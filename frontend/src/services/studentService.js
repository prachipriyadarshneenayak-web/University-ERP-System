/*
  Student Service
  ----------------
  This file contains all student-related API functions.
*/

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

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
 * Get all students
 */
export async function getStudents() {
  const response = await fetch(`${API_BASE_URL}/students`, {
    method: "GET",
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch students.");
  }

  return response.json();
}

/**
 * Get a single student by ID
 */
export async function getStudentById(id) {
  const response = await fetch(`${API_BASE_URL}/students/${id}`, {
    method: "GET",
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch student.");
  }

  return response.json();
}

/**
 * Create a new student
 */
export async function createStudent(studentData) {
  const response = await fetch(`${API_BASE_URL}/students`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(studentData),
  });

  if (!response.ok) {
    throw new Error("Failed to create student.");
  }

  return response.json();
}

/**
 * Update an existing student
 */
export async function updateStudent(id, studentData) {
  const response = await fetch(`${API_BASE_URL}/students/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(studentData),
  });

  if (!response.ok) {
    throw new Error("Failed to update student.");
  }

  return response.json();
}

/**
 * Delete a student
 */
export async function deleteStudent(id) {
  const response = await fetch(
    `${API_BASE_URL}/students/${id}`,
    {
      method: "DELETE",
      headers: getHeaders(),
    }
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to delete student."
    );
  }

  return data;
}