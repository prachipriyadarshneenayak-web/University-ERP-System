import { useState } from "react";
import { useToast } from "../context/ToastContext";

function Notices() {
  const { showToast } = useToast();
  const [showModal, setShowModal] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [editNotice, setEditNotice] = useState(null);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [audienceFilter, setAudienceFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const noticesPerPage = 5;

  const [noticeData, setNoticeData] = useState([
    {
      id: "NOT001",
      title: "End Semester Examination Schedule",
      type: "Examination",
      audience: "All Students",
      priority: "High",
      date: "2026-09-05",
      expiry: "2026-09-30",
      status: "Published",
      content:
        "The end semester examination schedule has been released. Students are advised to check the examination timetable and prepare accordingly.",
      attachment: "Exam_Schedule.pdf",
    },
    {
      id: "NOT002",
      title: "Attendance Shortage Notice",
      type: "Academic",
      audience: "CSE Students",
      priority: "Medium",
      date: "2026-09-07",
      expiry: "2026-09-20",
      status: "Published",
      content:
        "Students with attendance below the required percentage are advised to contact their respective department office.",
      attachment: "Attendance_Notice.pdf",
    },
    {
      id: "NOT003",
      title: "Faculty Development Program",
      type: "Faculty",
      audience: "All Faculty",
      priority: "Low",
      date: "2026-09-08",
      expiry: "2026-09-25",
      status: "Published",
      content:
        "The university is organizing a faculty development program. Interested faculty members can register through the department office.",
      attachment: "FDP_Details.pdf",
    },
    {
      id: "NOT004",
      title: "Library Timing Update",
      type: "General",
      audience: "All Students",
      priority: "Low",
      date: "2026-09-10",
      expiry: "2026-10-10",
      status: "Draft",
      content:
        "The university library timing has been updated. The revised schedule will be applicable from the upcoming week.",
      attachment: "No Attachment",
    },
  ]);

  // Priority CSS
  const getPriorityClass = (priority) => {
    if (priority === "High") return "high";
    if (priority === "Medium") return "medium";
    return "low";
  };

  // Date formatting
  const formatDate = (date) => {
    if (!date) return "Not Available";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // Search + Filters
  const filteredNotices = noticeData.filter((notice) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      notice.id.toLowerCase().includes(searchText) ||
      notice.title.toLowerCase().includes(searchText) ||
      notice.content.toLowerCase().includes(searchText);

    const matchesType =
      typeFilter === "" ||
      notice.type === typeFilter;

    const matchesAudience =
      audienceFilter === "" ||
      notice.audience === audienceFilter;

    const matchesPriority =
      priorityFilter === "" ||
      notice.priority === priorityFilter;

    const matchesStatus =
      statusFilter === "" ||
      notice.status === statusFilter;

    return (
      matchesSearch &&
      matchesType &&
      matchesAudience &&
      matchesPriority &&
      matchesStatus
    );
  });

  // Summary
  const publishedCount = filteredNotices.filter(
    (notice) => notice.status === "Published"
  ).length;

  const draftCount = filteredNotices.filter(
    (notice) => notice.status === "Draft"
  ).length;

  const highPriorityCount = filteredNotices.filter(
    (notice) => notice.priority === "High"
  ).length;

  // Pagination
  const totalPages = Math.ceil(
    filteredNotices.length / noticesPerPage
  );

  const startIndex =
    (currentPage - 1) * noticesPerPage;

  const currentNotices = filteredNotices.slice(
    startIndex,
    startIndex + noticesPerPage
  );

  // Add Notice
  const handleAddNotice = (e) => {
    e.preventDefault();

    const form = e.target;

    const newNotice = {
      id: `NOT${String(noticeData.length + 1).padStart(
        3,
        "0"
      )}`,
      title: form.title.value,
      type: form.type.value,
      audience: form.audience.value,
      priority: form.priority.value,
      date: form.publishDate.value,
      expiry: form.expiryDate.value,
      status: form.status.value,
      content: form.content.value,
      attachment:
        form.attachment.files.length > 0
          ? form.attachment.files[0].name
          : "No Attachment",
    };

    setNoticeData((prev) => [...prev, newNotice]);

    setCurrentPage(1);
    setShowModal(false);

    alert("Notice created successfully!");
  };

  // Delete Notice
  const handleDelete = (notice) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${notice.title}"?`
    );

    if (confirmDelete) {
      setNoticeData((prev) =>
        prev.filter((item) => item.id !== notice.id)
      );

      setSelectedNotice(null);

      showToast("Notice deleted successfully!", "success");
    }
  };

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setTypeFilter("");
    setAudienceFilter("");
    setPriorityFilter("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  // Update Notice
  const handleUpdateNotice = (e) => {
    e.preventDefault();

    const form = e.target;

    const updatedNotice = {
      ...editNotice,
      title: form.title.value,
      type: form.type.value,
      audience: form.audience.value,
      priority: form.priority.value,
      date: form.publishDate.value,
      expiry: form.expiryDate.value,
      status: form.status.value,
      content: form.content.value,
      attachment:
        form.attachment.files.length > 0
          ? form.attachment.files[0].name
          : editNotice.attachment,
    };

    setNoticeData((prev) =>
      prev.map((item) =>
        item.id === editNotice.id
          ? updatedNotice
          : item
      )
    );

    setEditNotice(null);

    alert("Notice updated successfully!");
  };

  return (
    <div className="notices-page">

      {/* Page Header */}
      <div className="page-header">

        <div>
          <h1>Notices Management</h1>

          <p>
            Create and manage university announcements and notices
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Create Notice
        </button>

      </div>

      {/* Filters */}
      <div className="student-toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search notice ID, title or content..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="filter-select"
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Types</option>
          <option value="Academic">Academic</option>
          <option value="Examination">Examination</option>
          <option value="Faculty">Faculty</option>
          <option value="General">General</option>
          <option value="Event">Event</option>
        </select>

        <select
          className="filter-select"
          value={audienceFilter}
          onChange={(e) => {
            setAudienceFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Audiences</option>
          <option value="All Students">
            All Students
          </option>
          <option value="All Faculty">
            All Faculty
          </option>
          <option value="CSE Students">
            CSE Students
          </option>
          <option value="Specific Department">
            Specific Department
          </option>
        </select>

        <select
          className="filter-select"
          value={priorityFilter}
          onChange={(e) => {
            setPriorityFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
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
          <option value="Published">Published</option>
          <option value="Draft">Draft</option>
        </select>

        {(search ||
          typeFilter ||
          audienceFilter ||
          priorityFilter ||
          statusFilter) && (
          <button
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear
          </button>
        )}

      </div>

      {/* Summary Cards */}
      <div className="attendance-summary">

        <div className="attendance-summary-card">
          <span>Total Notices</span>
          <strong>
            {filteredNotices.length}
          </strong>
        </div>

        <div className="attendance-summary-card">
          <span>Published</span>
          <strong>
            {publishedCount}
          </strong>
        </div>

        <div className="attendance-summary-card">
          <span>Drafts</span>
          <strong>
            {draftCount}
          </strong>
        </div>

        <div className="attendance-summary-card">
          <span>High Priority</span>
          <strong>
            {highPriorityCount}
          </strong>
        </div>

      </div>

      {/* Notice Table */}
      <div className="student-table-card">

        <div className="table-header">

          <div>
            <h2>Notice List</h2>

            <p>
              {filteredNotices.length} notices found
            </p>
          </div>

          <button
            className="secondary-button"
            onClick={() =>
              alert("Notice report generated successfully!")
            }
          >
            Generate Report
          </button>

        </div>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Notice</th>
                <th>Type</th>
                <th>Audience</th>
                <th>Priority</th>
                <th>Published Date</th>
                <th>Expiry Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {currentNotices.length > 0 ? (
                currentNotices.map((notice) => (

                  <tr key={notice.id}>

                    <td>

                      <div>
                        <strong>
                          {notice.title}
                        </strong>

                        <div
                          style={{
                            fontSize: "11px",
                            color: "#6b7280",
                            marginTop: "4px",
                          }}
                        >
                          {notice.id}
                        </div>
                      </div>

                    </td>

                    <td>
                      {notice.type}
                    </td>

                    <td>
                      {notice.audience}
                    </td>

                    <td>

                      <span
                        className={`notice-priority ${getPriorityClass(
                          notice.priority
                        )}`}
                      >
                        {notice.priority}
                      </span>

                    </td>

                    <td>
                      {formatDate(notice.date)}
                    </td>

                    <td>
                      {formatDate(notice.expiry)}
                    </td>

                    <td>

                      <span
                        className={`status ${
                          notice.status === "Published"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {notice.status}
                      </span>

                    </td>

                    <td>

                      <div className="action-buttons">

                        <button
                          onClick={() =>
                            setSelectedNotice(notice)
                          }
                        >
                          View
                        </button>

                        <button
                          onClick={() =>
                            setEditNotice(notice)
                          }
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(notice)
                          }
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))
              ) : (

                <tr>

                  <td
                    colSpan="8"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "#6b7280",
                    }}
                  >
                    No notices found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredNotices.length > 0 && (
          <div className="pagination">

            <div className="pagination-info">

              Showing{" "}
              <strong>
                {startIndex + 1}
              </strong>

              {" - "}

              <strong>
                {Math.min(
                  startIndex + noticesPerPage,
                  filteredNotices.length
                )}
              </strong>

              {" of "}

              <strong>
                {filteredNotices.length}
              </strong>

              {" notices"}

            </div>

            <div className="pagination-controls">

              <button
                className="pagination-button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(
                    currentPage - 1
                  )
                }
              >
                ← Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (

                <button
                  key={page}
                  className={`pagination-number ${
                    currentPage === page
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setCurrentPage(page)
                  }
                >
                  {page}
                </button>

              ))}

              <button
                className="pagination-button"
                disabled={
                  currentPage === totalPages
                }
                onClick={() =>
                  setCurrentPage(
                    currentPage + 1
                  )
                }
              >
                Next →
              </button>

            </div>

          </div>
        )}

      </div>

      {/* Create Notice Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Create Notice</h2>

                <p>
                  Create a new university announcement
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setShowModal(false)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={handleAddNotice}>

              <div className="form-grid">

                <div className="form-field full-width">
                  <label>Notice Title *</label>

                  <input
                    name="title"
                    type="text"
                    placeholder="Enter notice title"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Notice Type *</label>

                  <select
                    name="type"
                    required
                  >
                    <option value="">
                      Select Notice Type
                    </option>

                    <option value="Academic">
                      Academic
                    </option>

                    <option value="Examination">
                      Examination
                    </option>

                    <option value="Faculty">
                      Faculty
                    </option>

                    <option value="General">
                      General
                    </option>

                    <option value="Event">
                      Event
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Target Audience *</label>

                  <select
                    name="audience"
                    required
                  >
                    <option value="">
                      Select Audience
                    </option>

                    <option value="All Students">
                      All Students
                    </option>

                    <option value="All Faculty">
                      All Faculty
                    </option>

                    <option value="CSE Students">
                      CSE Students
                    </option>

                    <option value="Specific Department">
                      Specific Department
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Priority *</label>

                  <select
                    name="priority"
                    defaultValue="Medium"
                    required
                  >
                    <option value="High">
                      High
                    </option>

                    <option value="Medium">
                      Medium
                    </option>

                    <option value="Low">
                      Low
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Status *</label>

                  <select
                    name="status"
                    defaultValue="Draft"
                    required
                  >
                    <option value="Draft">
                      Draft
                    </option>

                    <option value="Published">
                      Published
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Publish Date *</label>

                  <input
                    name="publishDate"
                    type="date"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Expiry Date</label>

                  <input
                    name="expiryDate"
                    type="date"
                  />
                </div>

                <div className="form-field full-width">
                  <label>Notice Content *</label>

                  <textarea
                    name="content"
                    rows="6"
                    placeholder="Write the notice content here..."
                    required
                  ></textarea>
                </div>

                <div className="form-field full-width">
                  <label>Attachment</label>

                  <input
                    name="attachment"
                    type="file"
                  />
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setShowModal(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Create Notice
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* View Notice Modal */}
      {selectedNotice && (
        <div className="modal-overlay">

          <div className="student-details-modal">

            <div className="modal-header">

              <div>
                <h2>Notice Details</h2>

                <p>
                  Complete notice information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedNotice(null)
                }
              >
                ×
              </button>

            </div>

            <div className="student-profile-header">

              <div className="large-student-avatar">
                N
              </div>

              <div className="student-profile-info">

                <h3>
                  {selectedNotice.title}
                </h3>

                <p>
                  Notice ID{" "}
                  <strong>
                    {selectedNotice.id}
                  </strong>
                </p>

                <span
                  className={`status ${
                    selectedNotice.status === "Published"
                      ? "active"
                      : "inactive"
                  }`}
                >
                  {selectedNotice.status}
                </span>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Notice Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Notice Type</span>
                  <strong>
                    {selectedNotice.type}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Target Audience</span>
                  <strong>
                    {selectedNotice.audience}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Priority</span>
                  <strong>
                    {selectedNotice.priority}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Status</span>
                  <strong>
                    {selectedNotice.status}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Publish Date</span>
                  <strong>
                    {formatDate(selectedNotice.date)}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Expiry Date</span>
                  <strong>
                    {formatDate(selectedNotice.expiry)}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Notice Content</h3>
              </div>

              <div className="detail-item">

                <strong
                  style={{
                    lineHeight: "1.7",
                    fontWeight: "500",
                  }}
                >
                  {selectedNotice.content}
                </strong>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Attachment</h3>
              </div>

              <div className="detail-item">

                <strong>
                  📎 {selectedNotice.attachment}
                </strong>

              </div>

            </div>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() =>
                  setSelectedNotice(null)
                }
              >
                Close
              </button>

              <button
                className="primary-button"
                onClick={() => {
                  setEditNotice(selectedNotice);
                  setSelectedNotice(null);
                }}
              >
                Edit Notice
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Edit Notice Modal */}
      {editNotice && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Edit Notice</h2>

                <p>
                  Update university announcement
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setEditNotice(null)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={handleUpdateNotice}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Notice ID</label>

                  <input
                    value={editNotice.id}
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>Status *</label>

                  <select
                    name="status"
                    defaultValue={editNotice.status}
                    required
                  >
                    <option value="Draft">
                      Draft
                    </option>

                    <option value="Published">
                      Published
                    </option>
                  </select>
                </div>

                <div className="form-field full-width">
                  <label>Notice Title *</label>

                  <input
                    name="title"
                    defaultValue={editNotice.title}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Notice Type *</label>

                  <select
                    name="type"
                    defaultValue={editNotice.type}
                    required
                  >
                    <option value="Academic">
                      Academic
                    </option>

                    <option value="Examination">
                      Examination
                    </option>

                    <option value="Faculty">
                      Faculty
                    </option>

                    <option value="General">
                      General
                    </option>

                    <option value="Event">
                      Event
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Target Audience *</label>

                  <select
                    name="audience"
                    defaultValue={editNotice.audience}
                    required
                  >
                    <option value="All Students">
                      All Students
                    </option>

                    <option value="All Faculty">
                      All Faculty
                    </option>

                    <option value="CSE Students">
                      CSE Students
                    </option>

                    <option value="Specific Department">
                      Specific Department
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Priority *</label>

                  <select
                    name="priority"
                    defaultValue={editNotice.priority}
                    required
                  >
                    <option value="High">
                      High
                    </option>

                    <option value="Medium">
                      Medium
                    </option>

                    <option value="Low">
                      Low
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Publish Date *</label>

                  <input
                    name="publishDate"
                    type="date"
                    defaultValue={editNotice.date}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Expiry Date</label>

                  <input
                    name="expiryDate"
                    type="date"
                    defaultValue={editNotice.expiry}
                  />
                </div>

                <div className="form-field full-width">
                  <label>Notice Content *</label>

                  <textarea
                    name="content"
                    rows="6"
                    defaultValue={editNotice.content}
                    required
                  ></textarea>
                </div>

                <div className="form-field full-width">
                  <label>Replace Attachment</label>

                  <input
                    name="attachment"
                    type="file"
                  />

                  <small
                    style={{
                      color: "#6b7280",
                      marginTop: "5px",
                    }}
                  >
                    Current: {editNotice.attachment}
                  </small>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setEditNotice(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Update Notice
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Notices;