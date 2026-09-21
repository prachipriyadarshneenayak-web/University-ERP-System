/*
  Student Service
  ----------------
  This file contains all student-related API functions.

  Backend API connect hone ke baad sirf yahin
  API URLs / requests manage karne honge.
*/

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

/**
 * Get all students
 */
export async function getStudents() {
  const response = await fetch(`${API_BASE_URL}/students`);

  if (!response.ok) {
    throw new Error("Failed to fetch students.");
  }

  return response.json();
}

/**
 * Get a single student by ID
 */
export async function getStudentById(id) {
  const response = await fetch(`${API_BASE_URL}/students/${id}`);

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
    headers: {
      "Content-Type": "application/json",
    },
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
    headers: {
      "Content-Type": "application/json",
    },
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
  const response = await fetch(`${API_BASE_URL}/students/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete student.");
  }

  return response.json();
}