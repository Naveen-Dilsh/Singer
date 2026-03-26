"use client";
import { useEffect, useState, useCallback } from "react";
import { getDepartments, createDepartment, updateDepartment, deleteDepartment } from "@/lib/api";

export default function DepartmentsPage() {
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState("");
  const [modal,   setModal]   = useState(null); // null | "add" | "edit"
  const [form,    setForm]    = useState({ departmentName: "" });
  const [editId,  setEditId]  = useState(null);
  const [error,   setError]   = useState("");
  const [saving,  setSaving]  = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try { setItems(await getDepartments()); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = items.filter((d) =>
    d.departmentName.toLowerCase().includes(search.toLowerCase()) ||
    String(d.departmentId).includes(search)
  );

  function openAdd() {
    setForm({ departmentName: "" });
    setEditId(null);
    setError("");
    setModal("add");
  }

  function openEdit(d) {
    setForm({ departmentName: d.departmentName });
    setEditId(d.departmentId);
    setError("");
    setModal("edit");
  }

  async function handleSave() {
    if (!form.departmentName.trim()) { setError("Department name is required."); return; }
    setSaving(true); setError("");
    try {
      if (modal === "add") await createDepartment(form);
      else                 await updateDepartment(editId, form);
      setModal(null); load();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!confirm(`Delete department ${id}?`)) return;
    try { await deleteDepartment(id); load(); }
    catch (e) { alert(e.message); }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>🏢 Departments</h2>
          <p>Manage department details</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>➕ Add Department</button>
      </div>

      <div className="search-bar">
        <input
          placeholder="🔍  Search departments…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading">Loading departments…</div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Dept ID</th>
                <th>Department Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={4} style={{ textAlign: "center", padding: 32, color: "var(--text-muted)" }}>No departments found</td></tr>
              ) : (
                filtered.map((d, i) => (
                  <tr key={d.departmentId}>
                    <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{i + 1}</td>
                    <td><code style={{ fontSize: 12 }}>{d.departmentId}</code></td>
                    <td><strong>{d.departmentName}</strong></td>
                    <td>
                      <div className="action-btns">
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(d)}>✏️ Edit</button>
                        <button className="btn btn-danger btn-sm"  onClick={() => handleDelete(d.departmentId)}>🗑 Delete</button>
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
            <h3>{modal === "add" ? "➕ Add Department" : "✏️ Edit Department"}</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <div className="form-field">
              <label>Department Name *</label>
              <input
                value={form.departmentName}
                onChange={(e) => setForm({ departmentName: e.target.value })}
                placeholder="e.g. Engineering"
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
