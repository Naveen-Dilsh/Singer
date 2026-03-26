"use client";
import { useEffect, useState } from "react";
import { getDepartments, getPositions, getEmployees } from "@/lib/api";
import Link from "next/link";

export default function HomePage() {
  const [stats, setStats] = useState({ employees: 0, departments: 0, positions: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    Promise.all([getEmployees(), getDepartments(), getPositions()])
      .then(([emps, depts, pos]) => {
        setStats({ employees: emps.length, departments: depts.length, positions: pos.length });
        setRecent(emps.slice(0, 5));
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Welcome to ABC Phone Book</h2>
          <p>Employee Contact Management System</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">👤</div>
          <div className="stat-info">
            <h3>{stats.employees}</h3>
            <p>Total Employees</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red">🏢</div>
          <div className="stat-info">
            <h3>{stats.departments}</h3>
            <p>Departments</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">🪑</div>
          <div className="stat-info">
            <h3>{stats.positions}</h3>
            <p>Positions</p>
          </div>
        </div>
      </div>

      <div className="table-card">
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
          <strong>Recent Employees</strong>
        </div>
        <table>
          <thead>
            <tr>
              <th>Emp No</th>
              <th>Name</th>
              <th>Department</th>
              <th>Position</th>
              <th>Mobile</th>
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 ? (
              <tr><td colSpan={5} className="loading">No employees yet</td></tr>
            ) : (
              recent.map((e) => (
                <tr key={e.employeeNo}>
                  <td><code style={{fontSize:12}}>{e.employeeNo}</code></td>
                  <td>{e.employeeName}</td>
                  <td>{e.departmentName}</td>
                  <td>{e.positionName}</td>
                  <td>{e.mobile}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
        <Link href="/employees" className="btn btn-primary">➕ Add Employee</Link>
        <Link href="/departments" className="btn btn-outline">Manage Departments</Link>
        <Link href="/positions"  className="btn btn-outline">Manage Positions</Link>
      </div>
    </div>
  );
}
