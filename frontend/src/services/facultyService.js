/*
  Faculty Service
  ----------------
  This file contains all faculty-related API functions.
*/

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:5000/api";

/**
 * Get authentication token
 */
function getToken() {
  return (
    localStorage.getItem("erpToken") ||
    sessionStorage.getItem("erpToken")
  );
}

/**
 * Get common headers
 */
function getHeaders() {
  const token = getToken();

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

/**
 * Get all faculty
 */
export async function getFaculty() {
  const response = await fetch(
    `${API_BASE_URL}/faculty`,
    {
      method: "GET",
      headers: getHeaders(),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch faculty."
    );
  }

  return data;
}

/**
 * Create faculty
 */
export async function createFaculty(facultyData) {
  const response = await fetch(
    `${API_BASE_URL}/faculty`,
    {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(facultyData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to create faculty."
    );
  }

  return data;
}

/**
 * Update faculty
 */
export async function updateFaculty(
  id,
  facultyData
) {
  const response = await fetch(
    `${API_BASE_URL}/faculty/${id}`,
    {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(facultyData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to update faculty."
    );
  }

  return data;
}

/**
 * Delete faculty
 */
export async function deleteFaculty(id) {
  const response = await fetch(
    `${API_BASE_URL}/faculty/${id}`,
    {
      method: "DELETE",
      headers: getHeaders(),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to delete faculty."
    );
  }

  return data;
}