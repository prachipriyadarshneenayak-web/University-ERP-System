import { useState } from "react";

function AddStudentModal({
  onClose,
  student = null,
  onAddStudent,
  onUpdateStudent,
  existingStudents = [],
}) {
  const isEditMode = Boolean(student);

  const [formData, setFormData] = useState({
    enrollmentNumber: student?.id || "",
    fullName: student?.name || "",
    email: student?.email || "",
    phone: student?.phone || "",
    dateOfBirth: student?.dateOfBirth || "",
    gender: student?.gender || "",
    department: student?.department || "",
    program: student?.program || "",
    semester: student?.semester || "",
    section: student?.section || "",
    status: student?.status || "Active",
    address: student?.address || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    const enrollment = formData.enrollmentNumber.trim();
    const name = formData.fullName.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();

    const normalizedEnrollment = enrollment.toLowerCase();
    const normalizedEmail = email.toLowerCase();

    const duplicateEnrollment = existingStudents.some(
      (existingStudent) =>
        existingStudent.id?.toLowerCase() === normalizedEnrollment &&
        existingStudent.id !== student?.id
    );

    const duplicateEmail = existingStudents.some(
      (existingStudent) =>
        existingStudent.email?.toLowerCase() === normalizedEmail &&
        existingStudent.id !== student?.id
    );

    if (duplicateEnrollment) {
      newErrors.enrollmentNumber =
        "This enrollment number already exists.";
    }

    if (duplicateEmail) {
      newErrors.email =
        "This email address is already registered.";
    }

    if (!enrollment) {
      newErrors.enrollmentNumber =
        "Enrollment number is required.";
    } else if (!/^SU\d{7}$/.test(enrollment)) {
      newErrors.enrollmentNumber =
        "Use format like SU2026005.";
    }

    if (!name) {
      newErrors.fullName = "Full name is required.";
    } else if (name.length < 3) {
      newErrors.fullName =
        "Name must contain at least 3 characters.";
    }

    if (!email) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    if (phone && !/^\d{10}$/.test(phone)) {
      newErrors.phone =
        "Phone number must contain 10 digits.";
    }

    if (!formData.department) {
      newErrors.department =
        "Please select a department.";
    }

    if (!formData.program) {
      newErrors.program =
        "Please select a program.";
    }

    if (!formData.semester) {
      newErrors.semester =
        "Please select a semester.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const studentData = {
      id: formData.enrollmentNumber.trim(),
      name: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      department: formData.department,
      program: formData.program,
      semester: formData.semester,
      section: formData.section,
      address: formData.address.trim(),
      status: student?.status || "Active",
    };

    if (isEditMode) {
      onUpdateStudent(studentData);
    } else {
      onAddStudent(studentData);
    }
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
      <div className="student-modal">
        {/* Header */}
        <div className="modal-header">
          <div>
            <h2>
              {isEditMode
                ? "Edit Student"
                : "Add New Student"}
            </h2>

            <p>
              {isEditMode
                ? "Update student information"
                : "Enter student information"}
            </p>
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

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            {/* Enrollment */}
            <div className="form-field">
              <label>
                Enrollment Number <span>*</span>
              </label>

              <input
                type="text"
                name="enrollmentNumber"
                placeholder="e.g. SU2026005"
                value={formData.enrollmentNumber}
                onChange={handleChange}
                disabled={isEditMode}
                className={
                  errors.enrollmentNumber
                    ? "input-error"
                    : ""
                }
              />

              {errors.enrollmentNumber && (
                <small className="form-error">
                  {errors.enrollmentNumber}
                </small>
              )}
            </div>

            {/* Full Name */}
            <div className="form-field">
              <label>
                Full Name <span>*</span>
              </label>

              <input
                type="text"
                name="fullName"
                placeholder="Enter full name"
                value={formData.fullName}
                onChange={handleChange}
                className={
                  errors.fullName
                    ? "input-error"
                    : ""
                }
              />

              {errors.fullName && (
                <small className="form-error">
                  {errors.fullName}
                </small>
              )}
            </div>

            {/* Email */}
            <div className="form-field">
              <label>
                Email Address <span>*</span>
              </label>

              <input
                type="email"
                name="email"
                placeholder="student@example.com"
                value={formData.email}
                onChange={handleChange}
                className={
                  errors.email
                    ? "input-error"
                    : ""
                }
              />

              {errors.email && (
                <small className="form-error">
                  {errors.email}
                </small>
              )}
            </div>

            {/* Phone */}
            <div className="form-field">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                placeholder="10 digit phone number"
                value={formData.phone}
                onChange={(e) => {
                  const value =
                    e.target.value.replace(/\D/g, "");

                  if (value.length <= 10) {
                    setFormData((prev) => ({
                      ...prev,
                      phone: value,
                    }));

                    setErrors((prev) => ({
                      ...prev,
                      phone: "",
                    }));
                  }
                }}
                className={
                  errors.phone
                    ? "input-error"
                    : ""
                }
                inputMode="numeric"
                maxLength="10"
              />

              {errors.phone && (
                <small className="form-error">
                  {errors.phone}
                </small>
              )}
            </div>

            {/* DOB */}
            <div className="form-field">
              <label>Date of Birth</label>

              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
              />
            </div>

            {/* Gender */}
            <div className="form-field">
              <label>Gender</label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">
                  Select Gender
                </option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Department */}
            <div className="form-field">
              <label>
                Department <span>*</span>
              </label>

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className={
                  errors.department
                    ? "input-error"
                    : ""
                }
              >
                <option value="">
                  Select Department
                </option>
                <option value="Computer Science">
                  Computer Science & Engineering
                </option>
                <option value="Information Technology">
                  Information Technology
                </option>
                <option value="Electronics">
                  Electronics & Communication
                </option>
                <option value="Mechanical">
                  Mechanical Engineering
                </option>
              </select>

              {errors.department && (
                <small className="form-error">
                  {errors.department}
                </small>
              )}
            </div>

            {/* Program */}
            <div className="form-field">
              <label>
                Program <span>*</span>
              </label>

              <select
                name="program"
                value={formData.program}
                onChange={handleChange}
                className={
                  errors.program
                    ? "input-error"
                    : ""
                }
              >
                <option value="">
                  Select Program
                </option>
                <option value="B.Tech">B.Tech</option>
                <option value="M.Tech">M.Tech</option>
                <option value="BCA">BCA</option>
                <option value="MCA">MCA</option>
              </select>

              {errors.program && (
                <small className="form-error">
                  {errors.program}
                </small>
              )}
            </div>

            {/* Semester */}
            <div className="form-field">
              <label>
                Semester <span>*</span>
              </label>

              <select
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                className={
                  errors.semester
                    ? "input-error"
                    : ""
                }
              >
                <option value="">
                  Select Semester
                </option>
                <option value="1">1st Semester</option>
                <option value="2">2nd Semester</option>
                <option value="3">3rd Semester</option>
                <option value="4">4th Semester</option>
                <option value="5">5th Semester</option>
                <option value="6">6th Semester</option>
                <option value="7">7th Semester</option>
                <option value="8">8th Semester</option>
              </select>

              {errors.semester && (
                <small className="form-error">
                  {errors.semester}
                </small>
              )}
            </div>

            {/* Section */}
            <div className="form-field">
              <label>Section</label>

              <select
                name="section"
                value={formData.section}
                onChange={handleChange}
              >
                <option value="">
                  Select Section
                </option>
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>

            {/* Status */}
            <div className="form-field">
              <label>
                Student Status <span>*</span>
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* Address */}
            <div className="form-field full-width">
              <label>Address</label>

              <textarea
                name="address"
                placeholder="Enter student address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          {/* Actions */}
          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
            >
              {isEditMode
                ? "Update Student"
                : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddStudentModal;