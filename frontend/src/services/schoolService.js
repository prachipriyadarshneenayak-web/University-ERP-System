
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
    throw new Error(data.message || "School request failed.");
  }

  return data;
}

export async function getSchools() {
  const response = await request(`${API_BASE_URL}/schools`);

  return response.data || [];
}

export async function getSchoolById(id) {
  const data = await request(`${API_BASE_URL}/schools/${id}`);
  return data.school;
}

export async function createSchool(school) {
  const response = await request(`${API_BASE_URL}/schools`, {
    method: "POST",
    body: JSON.stringify(school),
  });

  return response.data || response.school;
}

export async function updateSchool(id, school) {
  const response = await request(`${API_BASE_URL}/schools/${id}`, {
    method: "PUT",
    body: JSON.stringify(school),
  });

  return response.data || response.school;
}

export async function deleteSchool(id) {
  return request(`${API_BASE_URL}/schools/${id}`, {
    method: "DELETE",
  });
}