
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
    throw new Error(data.message || "Program request failed.");
  }

  return data;
}

export async function getPrograms() {
  const response = await request(`${API_BASE_URL}/programs`);
  return response.programs || [];
}

export async function getProgramById(id) {
  const response = await request(`${API_BASE_URL}/programs/${id}`);
  return response.program;
}

export async function createProgram(program) {
  const response = await request(`${API_BASE_URL}/programs`, {
    method: "POST",
    body: JSON.stringify(program),
  });

  return response.program;
}

export async function updateProgram(id, program) {
  const response = await request(`${API_BASE_URL}/programs/${id}`, {
    method: "PUT",
    body: JSON.stringify(program),
  });

  return response.program;
}

export async function deleteProgram(id) {
  return request(`${API_BASE_URL}/programs/${id}`, {
    method: "DELETE",
  });
}