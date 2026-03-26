const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// ─── Employees ────────────────────────────────────────────────────────────────

export async function getEmployees() {
  const res = await fetch(`${BASE_URL}/api/employees`);
  if (!res.ok) throw new Error("Failed to fetch employees");
  return res.json();
}

export async function getEmployee(employeeNo) {
  const res = await fetch(`${BASE_URL}/api/employees/${employeeNo}`);
  if (!res.ok) throw new Error("Employee not found");
  return res.json();
}

export async function createEmployee(data) {
  const res = await fetch(`${BASE_URL}/api/employees`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to create employee");
  }
  return res.json();
}

export async function updateEmployee(employeeNo, data) {
  const res = await fetch(`${BASE_URL}/api/employees/${employeeNo}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to update employee");
  }
}

export async function deleteEmployee(employeeNo) {
  const res = await fetch(`${BASE_URL}/api/employees/${employeeNo}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete employee");
}

export async function getEmployeeImage(employeeNo) {
  const res = await fetch(`${BASE_URL}/api/employees/${employeeNo}/image`);
  if (!res.ok) return null;
  return res.json();
}

// ─── Departments ──────────────────────────────────────────────────────────────

export async function getDepartments() {
  const res = await fetch(`${BASE_URL}/api/departments`);
  if (!res.ok) throw new Error("Failed to fetch departments");
  return res.json();
}

export async function getDepartment(id) {
  const res = await fetch(`${BASE_URL}/api/departments/${id}`);
  if (!res.ok) throw new Error("Department not found");
  return res.json();
}

export async function createDepartment(data) {
  const res = await fetch(`${BASE_URL}/api/departments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create department");
  return res.json();
}

export async function updateDepartment(id, data) {
  const res = await fetch(`${BASE_URL}/api/departments/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update department");
}

export async function deleteDepartment(id) {
  const res = await fetch(`${BASE_URL}/api/departments/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete department");
}

// ─── Positions ────────────────────────────────────────────────────────────────

export async function getPositions() {
  const res = await fetch(`${BASE_URL}/api/positions`);
  if (!res.ok) throw new Error("Failed to fetch positions");
  return res.json();
}

export async function getPosition(id) {
  const res = await fetch(`${BASE_URL}/api/positions/${id}`);
  if (!res.ok) throw new Error("Position not found");
  return res.json();
}

export async function createPosition(data) {
  const res = await fetch(`${BASE_URL}/api/positions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create position");
  return res.json();
}

export async function updatePosition(id, data) {
  const res = await fetch(`${BASE_URL}/api/positions/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update position");
}

export async function deletePosition(id) {
  const res = await fetch(`${BASE_URL}/api/positions/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete position");
}
