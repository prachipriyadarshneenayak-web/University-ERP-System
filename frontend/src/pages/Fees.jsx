
import { useEffect, useState } from "react";
import { useToast } from "../context/ToastContext";
import {
  getFees,
  createFee,
  markFeeAsPaid,
} from "../services/feeService";


const mapFeeFromApi = (fee) => {
  const amount = Number(fee.amount || 0);
  const student = fee.student || {};

  const paid =
    fee.paidAmount !== undefined && fee.paidAmount !== null
      ? Number(fee.paidAmount)
      : fee.status === "Paid"
        ? amount
        : 0;

  const pending =
    fee.pendingAmount !== undefined && fee.pendingAmount !== null
      ? Number(fee.pendingAmount)
      : Math.max(0, amount - paid);

  const labels = {
    Tuition: "Tuition Fee",
    Hostel: "Hostel Fee",
    Examination: "Examination Fee",
    Library: "Library Fee",
    Transport: "Transport Fee",
    Other: "Other",
  };

  return {
    id: fee._id,
    studentId: student.studentId || "N/A",
    student: student.name || "Unknown Student",
    department:
      typeof student.department === "string"
        ? student.department
        : student.department?.name || "—",
    semester: student.semester ?? "—",
    feeType: labels[fee.feeType] || fee.feeType,
    total: amount,
    paid,
    pending,
    paymentMode: fee.paymentMethod || "Not recorded",
    transactionId: fee.transactionId || "Not available",
    date: fee.paymentDate || null,
    dueDate: fee.dueDate,
    status: fee.status,
    remarks: fee.remarks || "No remarks",
  };
};

function Fees() {
  const { showToast } = useToast();

  const [feeData, setFeeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedFee, setSelectedFee] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [feeTypeFilter, setFeeTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const feesPerPage = 5;

  const loadFees = async () => {
    try {
      setLoading(true);
      const fees = await getFees();
      setFeeData(fees.map(mapFeeFromApi));
    } catch (error) {
      showToast(error.message || "Unable to load fee records.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFees();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not Available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not Available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const filteredFees = feeData.filter((fee) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      fee.id,
      fee.studentId,
      fee.student,
    ].some((value) =>
      String(value || "").toLowerCase().includes(searchText)
    );

    return (
      matchesSearch &&
      (!departmentFilter || fee.department === departmentFilter) &&
      (!feeTypeFilter || fee.feeType === feeTypeFilter) &&
      (!statusFilter || fee.status === statusFilter)
    );
  });

  const totalCollected = filteredFees.reduce(
    (sum, fee) => sum + fee.paid,
    0
  );

  const totalPending = filteredFees.reduce(
    (sum, fee) => sum + fee.pending,
    0
  );

  const paidRecords = filteredFees.filter(
    (fee) => fee.status === "Paid"
  ).length;

  const totalPages = Math.ceil(filteredFees.length / feesPerPage);
  const startIndex = (currentPage - 1) * feesPerPage;
  const currentFees = filteredFees.slice(
    startIndex,
    startIndex + feesPerPage
  );

  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("");
    setFeeTypeFilter("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  
const handleAddPayment = async (e) => {
  e.preventDefault();

  const form = e.currentTarget;
  const data = new FormData(form);

  const studentId = String(data.get("studentId") || "").trim();
  const feeType = String(data.get("feeType") || "");
  const total = Number(data.get("totalFee"));
  const paid = Number(data.get("paidAmount"));
  const dueDate = String(data.get("dueDate") || "");

  if (!studentId || !feeType || !dueDate) {
    showToast("Please fill all required fields.", "error");
    return;
  }

  if (!Number.isFinite(total) || total <= 0) {
    showToast("Total fee must be greater than zero.", "error");
    return;
  }

  if (!Number.isFinite(paid) || paid < 0 || paid > total) {
    showToast(
      "Paid amount must be between zero and total fee.",
      "error"
    );
    return;
  }

  const paymentDate = String(data.get("paymentDate") || "");
  const rawMode = String(data.get("paymentMode") || "");
  const transactionId = String(data.get("transactionId") || "").trim();

  if (paid > 0 && (!paymentDate || !rawMode)) {
    showToast(
      "Payment date and payment mode are required when making a payment.",
      "error"
    );
    return;
  }

  const payload = {
    student: studentId,
    feeType,
    amount: total,
    dueDate,
    remarks: String(data.get("remarks") || "").trim(),
  };

  try {
    setSaving(true);

    const createdFee = await createFee(payload);

    if (paid > 0) {
      const paymentMethod =
        rawMode === "Online Payment" ? "Online" : rawMode;

      await markFeeAsPaid(createdFee._id, {
        amount: paid,
        paymentDate,
        paymentMethod,
        transactionId,
      });
    }

    await loadFees();

    setCurrentPage(1);
    setShowModal(false);
    showToast("Fee record saved successfully!", "success");
  } catch (error) {
    showToast(
      error.message ||
        "Failed to save fee record. Check the backend response.",
      "error"
    );
  } finally {
    setSaving(false);
  }
};


  const handleEditUnavailable = () => {
    showToast(
      "Fee editing API is not available in the backend yet.",
      "error"
    );
  };

  const handleDeleteUnavailable = () => {
    showToast(
      "Fee deletion API is not available in the backend yet.",
      "error"
    );
  };

  return (
    <div className="fees-page">
      <div className="page-header">
        <div>
          <h1>Fees Management</h1>
          <p>Manage student fees, payments and pending dues</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Add Fee Payment
        </button>
      </div>

      <div className="student-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search fee ID, student or ID..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="filter-select"
          value={departmentFilter}
          onChange={(e) => {
            setDepartmentFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="ME">ME</option>
        </select>

        <select
          className="filter-select"
          value={feeTypeFilter}
          onChange={(e) => {
            setFeeTypeFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Fee Types</option>
          <option value="Tuition Fee">Tuition Fee</option>
          <option value="Examination Fee">Examination Fee</option>
          <option value="Hostel Fee">Hostel Fee</option>
          <option value="Transport Fee">Transport Fee</option>
          <option value="Library Fee">Library Fee</option>
          <option value="Other">Other</option>
        </select>

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
        </select>

        {(search || departmentFilter || feeTypeFilter || statusFilter) && (
          <button className="secondary-button" onClick={resetFilters}>
            Clear
          </button>
        )}
      </div>

      <div className="attendance-summary">
        <div className="attendance-summary-card">
          <span>Total Fee Records</span>
          <strong>{filteredFees.length}</strong>
        </div>

        <div className="attendance-summary-card">
          <span>Total Collected</span>
          <strong>₹{totalCollected.toLocaleString("en-IN")}</strong>
        </div>

        <div className="attendance-summary-card">
          <span>Total Pending</span>
          <strong>₹{totalPending.toLocaleString("en-IN")}</strong>
        </div>

        <div className="attendance-summary-card">
          <span>Paid Records</span>
          <strong>{paidRecords}</strong>
        </div>
      </div>

      <div className="student-table-card">
        <div className="table-header">
          <div>
            <h2>Fee Records</h2>
            <p>{filteredFees.length} payment records found</p>
          </div>

          <button
            className="secondary-button"
            onClick={() =>
              showToast("Report generation is not connected yet.", "error")
            }
          >
            Generate Report
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Fee ID</th>
                <th>Student</th>
                <th>Fee Type</th>
                <th>Total Fee</th>
                <th>Paid</th>
                <th>Pending</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center", padding: "30px" }}>
                    Loading fee records...
                  </td>
                </tr>
              ) : currentFees.length > 0 ? (
                currentFees.map((fee) => (
                  <tr key={fee.id}>
                    <td><strong>{fee.id}</strong></td>

                    <td>
                      <div className="student-name">
                        <div className="student-avatar">
                          {fee.student.charAt(0)}
                        </div>
                        <div>
                          <strong>{fee.student}</strong>
                          <small>{fee.studentId}</small>
                        </div>
                      </div>
                    </td>

                    <td>{fee.feeType}</td>
                    <td>₹{fee.total.toLocaleString("en-IN")}</td>
                    <td><strong>₹{fee.paid.toLocaleString("en-IN")}</strong></td>
                    <td>₹{fee.pending.toLocaleString("en-IN")}</td>

                    <td>
                      <span
                        className={`status ${
                          fee.status === "Paid"
                            ? "active"
                            : fee.status === "Overdue"
                            ? "completed"
                            : "inactive"
                        }`}
                      >
                        {fee.status}
                      </span>
                    </td>

                    <td>{formatDate(fee.dueDate)}</td>

                    <td>
                      <div className="action-buttons">
                        <button onClick={() => setSelectedFee(fee)}>
                          View
                        </button>
                        <button onClick={handleEditUnavailable}>
                          Edit
                        </button>
                        <button onClick={handleDeleteUnavailable}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "#6b7280",
                    }}
                  >
                    No fee records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && filteredFees.length > 0 && (
          <div className="pagination">
            <div className="pagination-info">
              Showing <strong>{startIndex + 1}</strong> -{" "}
              <strong>{Math.min(startIndex + feesPerPage, filteredFees.length)}</strong>{" "}
              of <strong>{filteredFees.length}</strong> records
            </div>

            <div className="pagination-controls">
              <button
                className="pagination-button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
              >
                ← Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    className={`pagination-number ${
                      currentPage === page ? "active" : ""
                    }`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                className="pagination-button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="student-modal">
            <div className="modal-header">
              <div>
                <h2>Add Fee Payment</h2>
                <p>Record a student fee payment</p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddPayment}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Student ID *</label>
                  <input
                    name="studentId"
                    placeholder="e.g. SU2026005"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Student Name *</label>
                  <input
                    name="studentName"
                    placeholder="Enter student name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Department *</label>
                  <select name="department" required defaultValue="">
                    <option value="">Select Department</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="ME">ME</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Semester *</label>
                  <select name="semester" required defaultValue="">
                    <option value="">Select Semester</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
                      <option key={semester} value={semester}>
                        Semester {semester}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>Fee Type *</label>
                  <select name="feeType" required defaultValue="">
                    <option value="">Select Fee Type</option>
                    <option value="Tuition">Tuition Fee</option>
                    <option value="Examination">Examination Fee</option>
                    <option value="Hostel">Hostel Fee</option>
                    <option value="Transport">Transport Fee</option>
                    <option value="Library">Library Fee</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Total Fee *</label>
                  <input
                    name="totalFee"
                    type="number"
                    placeholder="Enter total fee"
                    min="1"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Paid Amount *</label>
                  <input
                    name="paidAmount"
                    type="number"
                    placeholder="Enter paid amount (0 if unpaid)"
                    min="0"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Payment Mode</label>
                  <select name="paymentMode" defaultValue="">
                    <option value="">Select Payment Mode</option>
                    <option value="Online Payment">Online Payment</option>
                    <option value="UPI">UPI</option>
                    <option value="Card">Debit/Credit Card</option>
                    <option value="Cash">Cash</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Due Date *</label>
                  <input name="dueDate" type="date" required />
                </div>

                <div className="form-field">
                  <label>Payment Date</label>
                  <input name="paymentDate" type="date" />
                </div>

                <div className="form-field">
                  <label>Transaction ID</label>
                  <input name="transactionId" placeholder="Enter transaction ID" />
                </div>

                <div className="form-field full-width">
                  <label>Remarks</label>
                  <textarea
                    name="remarks"
                    rows="3"
                    placeholder="Enter remarks if required"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowModal(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Payment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedFee && (
        <div className="modal-overlay">
          <div className="student-details-modal">
            <div className="modal-header">
              <div>
                <h2>Fee Payment Details</h2>
                <p>Complete payment information</p>
              </div>

              <button
                className="close-button"
                onClick={() => setSelectedFee(null)}
              >
                ×
              </button>
            </div>

            <div className="student-profile-header">
              <div className="large-student-avatar">₹</div>
              <div className="student-profile-info">
                <h3>{selectedFee.student}</h3>
                <p>
                  Student ID <strong>{selectedFee.studentId}</strong>
                </p>
                <span className="status">{selectedFee.status}</span>
              </div>
            </div>

            <div className="details-section">
              <div className="details-section-title">
                <h3>Fee Information</h3>
              </div>

              <div className="student-details-grid">
                <div className="detail-item">
                  <span>Fee ID</span>
                  <strong>{selectedFee.id}</strong>
                </div>
                <div className="detail-item">
                  <span>Fee Type</span>
                  <strong>{selectedFee.feeType}</strong>
                </div>
                <div className="detail-item">
                  <span>Department</span>
                  <strong>{selectedFee.department}</strong>
                </div>
                <div className="detail-item">
                  <span>Semester</span>
                  <strong>{selectedFee.semester}</strong>
                </div>
                <div className="detail-item">
                  <span>Due Date</span>
                  <strong>{formatDate(selectedFee.dueDate)}</strong>
                </div>
              </div>
            </div>

            <div className="details-section">
              <div className="details-section-title">
                <h3>Payment Information</h3>
              </div>

              <div className="student-details-grid">
                <div className="detail-item">
                  <span>Total Fee</span>
                  <strong>₹{selectedFee.total.toLocaleString("en-IN")}</strong>
                </div>
                <div className="detail-item">
                  <span>Paid Amount</span>
                  <strong>₹{selectedFee.paid.toLocaleString("en-IN")}</strong>
                </div>
                <div className="detail-item">
                  <span>Pending Amount</span>
                  <strong>₹{selectedFee.pending.toLocaleString("en-IN")}</strong>
                </div>
                <div className="detail-item">
                  <span>Payment Mode</span>
                  <strong>{selectedFee.paymentMode}</strong>
                </div>
                <div className="detail-item">
                  <span>Transaction ID</span>
                  <strong>{selectedFee.transactionId}</strong>
                </div>
                <div className="detail-item">
                  <span>Payment Date</span>
                  <strong>{formatDate(selectedFee.date)}</strong>
                </div>
              </div>
            </div>

            <div className="details-section">
              <div className="details-section-title">
                <h3>Remarks</h3>
              </div>
              <div className="detail-item">
                <strong>{selectedFee.remarks}</strong>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="cancel-button"
                onClick={() => setSelectedFee(null)}
              >
                Close
              </button>
              <button
                className="primary-button"
                onClick={handleEditUnavailable}
              >
                Edit Payment
              </button>
              <button
                className="secondary-button"
                onClick={handleDeleteUnavailable}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Fees;
