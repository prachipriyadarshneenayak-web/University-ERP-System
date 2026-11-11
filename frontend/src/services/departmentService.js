
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:5000/api";

function getAuthHeaders() {
  const token =
    localStorage.getItem("erpToken") ||
    sessionStorage.getItem("erpToken");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Department request failed."
    );
  }

  return data;
}

export async function getDepartments() {
  const data = await request(`${API_BASE_URL}/departments`);
  return data.departments;
}

export async function getDepartmentById(id) {
  const data = await request(`${API_BASE_URL}/departments/${id}`);
  return data.department;
}

export async function createDepartment(department) {
  const data = await request(`${API_BASE_URL}/departments`, {
    method: "POST",
    body: JSON.stringify(department),
  });

  return data.department;
}

export async function updateDepartment(id, department) {
  const data = await request(`${API_BASE_URL}/departments/${id}`, {
    method: "PUT",
    body: JSON.stringify(department),
  });

  return data.department;
}

export async function deleteDepartment(id) {
  return request(`${API_BASE_URL}/departments/${id}`, {
    method: "DELETE",
  });
}