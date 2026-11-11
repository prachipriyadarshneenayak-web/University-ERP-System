
import { useEffect, useState } from "react";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000/api/courses";

function Course() {
  const { showToast } = useToast();
  const { token, user } = useAuth();

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const isAdmin = user?.role === "admin";

  // Fetch courses from database
  const fetchCourses = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch courses");
      }

      setCourses(data.courses || []);
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchCourses();
    }
  }, [token]);

  // Add course to database
  const handleAddCourse = async (e) => {
    e.preventDefault();

    const form = e.target;

    const courseData = {
      courseCode: form.courseCode.value.trim().toUpperCase(),
      courseName: form.courseName.value.trim(),
      department: form.department.value.trim(),
      credits: Number(form.credits.value),
      semester: Number(form.semester.value),
      description: form.description.value.trim(),
    };

    try {
      setSaving(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(courseData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Course could not be added");
      }

      showToast("Course added successfully!", "success");
      setShowModal(false);
      form.reset();

      await fetchCourses();
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setSaving(false);
    }
  };

  // Deactivate course
  const handleDeactivate = async (courseCode) => {
    if (!window.confirm("Are you sure you want to deactivate this course?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/${encodeURIComponent(courseCode)}/deactivate`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to deactivate course");
      }

      showToast("Course deactivated successfully!", "success");
      await fetchCourses();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const filteredCourses = courses.filter((course) => {
    const searchText = search.toLowerCase();

    return (
      course.courseCode?.toLowerCase().includes(searchText) ||
      course.courseName?.toLowerCase().includes(searchText) ||
      course.department?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="subjects-page">
      <div className="page-header">
        <div>
          <h1>Course Management</h1>
          <p>Manage university courses and academic details</p>
        </div>

        {isAdmin && (
          <button
            className="primary-button"
            onClick={() => setShowModal(true)}
          >
            + Add Course
          </button>
        )}
      </div>

      <div className="student-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search by course code, name or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="student-table-card">
        <div className="table-header">
          <div>
            <h2>Course List</h2>
            <p>{filteredCourses.length} courses found</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Credits</th>
                <th>Status</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} style={{ textAlign: "center", padding: "30px" }}>
                    Loading courses...
                  </td>
                </tr>
              ) : filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <tr key={course._id}>
                    <td><strong>{course.courseCode}</strong></td>
                    <td><strong>{course.courseName}</strong></td>
                    <td>{course.department}</td>
                    <td>{course.semester}</td>
                    <td>{course.credits}</td>
                    <td>
                      <span className={`status ${course.isActive === false ? "inactive" : "active"}`}>
                        {course.isActive === false ? "Inactive" : "Active"}
                      </span>
                    </td>

                    {isAdmin && (
                      <td>
                        {course.isActive !== false && (
                          <div className="action-buttons">
                            <button onClick={() => handleDeactivate(course.courseCode)}>
                              Deactivate
                            </button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} style={{ textAlign: "center", padding: "30px", color: "#6b7280" }}>
                    No courses found. {isAdmin ? "Click Add Course to create one." : ""}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="student-modal">
            <div className="modal-header">
              <div>
                <h2>Add New Course</h2>
                <p>Enter course information</p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddCourse}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Course Code *</label>
                  <input name="courseCode" placeholder="e.g. CSE501" required />
                </div>

                <div className="form-field">
                  <label>Course Name *</label>
                  <input name="courseName" placeholder="Enter course name" required />
                </div>

                <div className="form-field">
                  <label>Department *</label>
                  <input name="department" placeholder="e.g. Computer Science" required />
                </div>

                <div className="form-field">
                  <label>Semester *</label>
                  <select name="semester" required defaultValue="">
                    <option value="" disabled>Select Semester</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                      <option key={number} value={number}>
                        Semester {number}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>Credits *</label>
                  <select name="credits" required defaultValue="">
                    <option value="" disabled>Select Credits</option>
                    {[1, 2, 3, 4, 5, 6].map((number) => (
                      <option key={number} value={number}>
                        {number} Credits
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    rows="3"
                    placeholder="Enter course description"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Add Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Course;