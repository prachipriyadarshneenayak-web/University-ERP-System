
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:5000/api";

function getAuthHeaders() {
  const token =
    localStorage.getItem("erpToken") ||
    sessionStorage.getItem("erpToken");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Get all fee records
export async function getFees() {
  const response = await fetch(`${API_BASE_URL}/fees`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch fees");
  }

  return data.fees;
}

// Create a fee record
export async function createFee(feeData) {
  const response = await fetch(`${API_BASE_URL}/fees`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(feeData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create fee");
  }

  return data.fee;
}

// Mark a fee as paid
export async function markFeeAsPaid(id, paymentData = {}) {
  const response = await fetch(
    `${API_BASE_URL}/fees/${id}/pay`,
    {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(paymentData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update payment");
  }

  return data.fee;
}
