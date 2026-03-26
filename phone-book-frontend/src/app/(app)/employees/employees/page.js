"use client";
import { useEffect, useState, useCallback } from "react";
import {
  getEmployees, createEmployee, updateEmployee, deleteEmployee,
  getDepartments, getPositions
} from "@/lib/api";

const EMPTY = {
  employeeNo: "", employeeName: "", gender: "Male",
  departmentId: "", positionId: "",
  mobile: "", phone: "", email: "", fax: "", picture: "",
};

export default function EmployeesPage() {
  const [employees, setEmployees]   = useState([]);
  const [departments, setDepts]     = useState([]);
  const [positions,   setPositions] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search,  setSearch]        = useState("");
  const [modal,   setModal]         = useState(null); // null | "add" | "edit" | "view"
  const [form,    setForm]          = useState(EMPTY);
  const [editNo,  setEditNo]        = useState(null);
  const [error,   setError]         = useState("");
  const [saving,  setSaving]        = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [emps, depts, pos] = await Promise.all([
        getEmployees(), getDepartments(), getPositions()
      ]);
      setEmployees(emps);
      setDepts(depts);
      setPositions(pos);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = employees.filter(
    (e) =>
      e.employeeNo.toLowerCase().includes(search.toLowerCase()) ||
      e.employeeName.toLowerCase().includes(search.toLowerCase()) ||
      (e.departmentName || "").toLowerCase().includes(search.toLowerCase())
  );

  function openAdd() {
    setForm({ ...EMPTY, departmentId: departments[0]?.departmentId ?? "", positionId: positions[0]?.positionId ?? "" });
    setEditNo(null);
    setError("");
    setModal("add");
  }

  function openEdit(emp) {
    setForm({
      employeeNo:   emp.employeeNo,
      employeeName: emp.employeeName,
      gender:       emp.gender,
      departmentId: emp.departmentId,
      positionId:   emp.positionId,
      mobile:       emp.mobile   || "",
      phone:        emp.phone    || "",
      email:        emp.email    || "",
      fax:          emp.fax      || "",
      picture:      emp.picture  || "",
    });
    setEditNo(emp.employeeNo);
    setError("");
    setModal("edit");
  }

  function openView(emp) {
    setForm(emp);
    setModal("view");
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        departmentId: Number(form.departmentId),
        positionId:   Number(form.positionId),
      };
      if (modal === "add") {
        await createEmployee(payload);
      } else {
        await updateEmployee(editNo, payload);
      }
      setModal(null);
      load();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(employeeNo) {
    if (!confirm(`Delete employee ${employeeNo}?`)) return;
    try { await deleteEmployee(employeeNo); load(); }
    catch (e) { alert(e.message); }
  }

  const genderBadge = (g) => {
    const cls = g === "Male" ? "badge-male" : g === "Female" ? "badge-female" : "badge-other";
    return <span className={`badge ${cls}`}>{g}</span>;
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>👤 Employees</h2>
          <p>Manage employee contact details</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>➕ Add Employee</button>
      </div>

      <div className="search-bar">
        <input
          placeholder="🔍  Search by name, number, or department…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading">Loading employees…</div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Photo</th>
                <th>Emp No</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Department</th>
                <th>Position</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={9} style={{textAlign:"center",padding:32,color:"var(--text-muted)"}}>No employees found</td></tr>
              ) : (
                filtered.map((emp) => (
                  <tr key={emp.employeeNo}>
                    <td>
                      {emp.picture ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={emp.picture} alt={emp.employeeName} className="emp-avatar" />
                      ) : (
                        <div className="emp-avatar" style={{display:"flex",alignItems:"center",justifyContent:"center",background:"#e2e8f0",fontSize:16}}>👤</div>
                      )}
                    </td>
                    <td><code style={{fontSize:12}}>{emp.employeeNo}</code></td>
                    <td><strong>{emp.employeeName}</strong></td>
                    <td>{genderBadge(emp.gender)}</td>
                    <td>{emp.departmentName}</td>
                    <td>{emp.positionName}</td>
                    <td>{emp.mobile}</td>
                    <td>{emp.email}</td>
                    <td>
                      <div className="action-btns">
                        <button className="btn btn-outline btn-sm" onClick={() => openView(emp)}>👁</button>
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(emp)}>✏️</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp.employeeNo)}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Modal ── */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>
              {modal === "add" ? "➕ Add Employee" : modal === "edit" ? "✏️ Edit Employee" : "👁 Employee Details"}
            </h3>

            {error && <div className="alert alert-error">{error}</div>}

            {modal === "view" ? (
              <ViewEmployee emp={form} departments={departments} positions={positions} />
            ) : (
              <div className="form-grid">
                <div className="form-field">
                  <label>Employee No *</label>
                  <input value={form.employeeNo} readOnly={modal === "edit"}
                    onChange={(e) => setForm({ ...form, employeeNo: e.target.value })}
                    placeholder="e.g. 7863" />
                </div>
                <div className="form-field">
                  <label>Employee Name *</label>
                  <input value={form.employeeName}
                    onChange={(e) => setForm({ ...form, employeeName: e.target.value })} />
                </div>
                <div className="form-field">
                  <label>Gender</label>
                  <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>Department</label>
                  <select value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })}>
                    {departments.map((d) => (
                      <option key={d.departmentId} value={d.departmentId}>{d.departmentName}</option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label>Position</label>
                  <select value={form.positionId} onChange={(e) => setForm({ ...form, positionId: e.target.value })}>
                    {positions.map((p) => (
                      <option key={p.positionId} value={p.positionId}>{p.positionName}</option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label>Mobile</label>
                  <input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
                </div>
                <div className="form-field">
                  <label>Phone</label>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="form-field">
                  <label>Fax</label>
                  <input value={form.fax} onChange={(e) => setForm({ ...form, fax: e.target.value })} />
                </div>
                <div className="form-field full">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="form-field full">
                  <label>Picture URL</label>
                  <input value={form.picture} onChange={(e) => setForm({ ...form, picture: e.target.value })}
                    placeholder="https://..." />
                </div>
              </div>
            )}

            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setModal(null)}>Cancel</button>
              {modal !== "view" && (
                <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                  {saving ? "Saving…" : "Save Employee"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ViewEmployee({ emp }) {
  const fields = [
    ["Employee No",  emp.employeeNo],
    ["Name",         emp.employeeName],
    ["Gender",       emp.gender],
    ["Department",   emp.departmentName],
    ["Position",     emp.positionName],
    ["Mobile",       emp.mobile],
    ["Phone",        emp.phone],
    ["Email",        emp.email],
    ["Fax",          emp.fax],
  ];
  return (
    <div>
      {emp.picture && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={emp.picture} alt={emp.employeeName}
          style={{ width:80, height:80, borderRadius:40, objectFit:"cover", marginBottom:16 }} />
      )}
      <div className="form-grid">
        {fields.map(([label, value]) => (
          <div className="form-field" key={label}>
            <label>{label}</label>
            <div style={{ padding:"9px 12px", border:"1.5px solid var(--border)", borderRadius:8, fontSize:14, background:"#f7fafc" }}>
              {value || "—"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
