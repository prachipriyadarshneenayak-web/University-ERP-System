function StudentDetailsModal({ student, onClose }) {
  if (!student) return null;

  const getInitials = (name = "") => {
    const words = name.trim().split(/\s+/);

    if (words.length >= 2) {
      return `${words[0].charAt(0)}${words[1].charAt(0)}`.toUpperCase();
    }

    return name.charAt(0).toUpperCase();
  };

  const displayValue = (value) => {
    return value && String(value).trim()
      ? value
      : "Not Available";
  };

  return (
    <div
      className="modal-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="student-details-modal">
        {/* Header */}
        <div className="modal-header">
          <div>
            <h2>Student Details</h2>
            <p>Complete student information</p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Profile Header */}
        <div className="student-profile-header">
          <div className="large-student-avatar">
            {getInitials(student.name)}
          </div>

          <div className="student-profile-info">
            <h3>{displayValue(student.name)}</h3>

            <p>
              Enrollment No.{" "}
              <strong>{displayValue(student.id)}</strong>
            </p>

            <span
              className={
                student.status === "Active"
                  ? "status active"
                  : "status inactive"
              }
            >
              {displayValue(student.status)}
            </span>
          </div>
        </div>

        {/* Personal Information */}
        <div className="details-section">
          <div className="details-section-title">
            <h3>Personal Information</h3>
          </div>

          <div className="student-details-grid">
            <div className="detail-item">
              <span>Full Name</span>
              <strong>
                {displayValue(student.name)}
              </strong>
            </div>

            <div className="detail-item">
              <span>Enrollment Number</span>
              <strong>
                {displayValue(student.id)}
              </strong>
            </div>

            <div className="detail-item">
              <span>Date of Birth</span>
              <strong>
                {displayValue(student.dateOfBirth)}
              </strong>
            </div>

            <div className="detail-item">
              <span>Gender</span>
              <strong>
                {displayValue(student.gender)}
              </strong>
            </div>
          </div>
        </div>

        {/* Academic Information */}
        <div className="details-section">
          <div className="details-section-title">
            <h3>Academic Information</h3>
          </div>

          <div className="student-details-grid">
            <div className="detail-item">
              <span>Department</span>
              <strong>
                {displayValue(student.department)}
              </strong>
            </div>

            <div className="detail-item">
              <span>Program</span>
              <strong>
                {displayValue(student.program)}
              </strong>
            </div>

            <div className="detail-item">
              <span>Semester</span>
              <strong>
                {student.semester
                  ? `${student.semester}${
                      student.semester === "1"
                        ? "st"
                        : student.semester === "2"
                        ? "nd"
                        : student.semester === "3"
                        ? "rd"
                        : "th"
                    } Semester`
                  : "Not Available"}
              </strong>
            </div>

            <div className="detail-item">
              <span>Section</span>
              <strong>
                {student.section
                  ? `Section ${student.section}`
                  : "Not Available"}
              </strong>
            </div>

            <div className="detail-item">
              <span>Academic Session</span>
              <strong>2026 - 2027</strong>
            </div>

            <div className="detail-item">
              <span>Student Status</span>
              <strong>{displayValue(student.status)}</strong>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="details-section">
          <div className="details-section-title">
            <h3>Contact Information</h3>
          </div>

          <div className="student-details-grid">
            <div className="detail-item">
              <span>Email Address</span>
              <strong>
                {displayValue(student.email)}
              </strong>
            </div>

            <div className="detail-item">
              <span>Phone Number</span>
              <strong>
                {displayValue(student.phone)}
              </strong>
            </div>

            <div className="detail-item full-width">
              <span>Address</span>
              <strong>
                {displayValue(student.address)}
              </strong>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentDetailsModal;