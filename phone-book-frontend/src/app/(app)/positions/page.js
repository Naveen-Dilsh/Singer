"use client";
import { useEffect, useState, useCallback } from "react";
import { getPositions, createPosition, updatePosition, deletePosition } from "@/lib/api";

export default function PositionsPage() {
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState("");
  const [modal,   setModal]   = useState(null);
  const [form,    setForm]    = useState({ positionName: "" });
  const [editId,  setEditId]  = useState(null);
  const [error,   setError]   = useState("");
  const [saving,  setSaving]  = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try { setItems(await getPositions()); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = items.filter((p) =>
    p.positionName.toLowerCase().includes(search.toLowerCase()) ||
    String(p.positionId).includes(search)
  );

  function openAdd() {
    setForm({ positionName: "" });
    setEditId(null);
    setError("");
    setModal("add");
  }

  function openEdit(p) {
    setForm({ positionName: p.positionName });
    setEditId(p.positionId);
    setError("");
    setModal("edit");
  }

  async function handleSave() {
    if (!form.positionName.trim()) { setError("Position name is required."); return; }
    setSaving(true); setError("");
    try {
      if (modal === "add") await createPosition(form);
      else                 await updatePosition(editId, form);
      setModal(null); load();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!confirm(`Delete position ${id}?`)) return;
    try { await deletePosition(id); load(); }
    catch (e) { alert(e.message); }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>🪑 Positions</h2>
          <p>Manage position details</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>➕ Add Position</button>
      </div>

      <div className="search-bar">
        <input
          placeholder="🔍  Search positions…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading">Loading positions…</div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Position ID</th>
                <th>Position Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={4} style={{ textAlign: "center", padding: 32, color: "var(--text-muted)" }}>No positions found</td></tr>
              ) : (
                filtered.map((p, i) => (
                  <tr key={p.positionId}>
                    <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{i + 1}</td>
                    <td><code style={{ fontSize: 12 }}>{p.positionId}</code></td>
                    <td><strong>{p.positionName}</strong></td>
                    <td>
                      <div className="action-btns">
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>✏️ Edit</button>
                        <button className="btn btn-danger btn-sm"  onClick={() => handleDelete(p.positionId)}>🗑 Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <h3>{modal === "add" ? "➕ Add Position" : "✏️ Edit Position"}</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <div className="form-field">
              <label>Position Name *</label>
              <input
                value={form.positionName}
                onChange={(e) => setForm({ positionName: e.target.value })}
                placeholder="e.g. Software Engineer"
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
              />
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
