import { useEffect, useMemo, useState } from "react";
import { useToast } from "../context/ToastContext";
import AddStudentModal from "../components/AddStudentModal";
import StudentDetailsModal from "../components/StudentDetailsModal";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import ConfirmDialog from "../components/ConfirmDialog";
// import studentMockData from "../services/studentMockData";
import {getStudents,createStudent,updateStudent,deleteStudent,} from "../services/studentService";

function Students() {
  const { showToast } = useToast();

  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [semester, setSemester] = useState("All Semesters");
  const [status, setStatus] = useState("All Status");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const studentsPerPage = 5;

  // const [studentsList, setStudentsList] = useState(studentMockData);
  const [studentsList, setStudentsList] = useState([]);

  // useEffect(() => {
  //   const fetchStudents = async () => {
  //     try {
  //       setLoading(true);
  //       setError(false);

  //       const data = await getStudents();

  //       if (!data.success) {
  //         throw new Error(
  //           data.message || "Failed to load students."
  //         );
  //       }

  //       const formattedStudents = data.students.map((student) => ({
  //         id: student.studentId,
  //         name: student.name,
  //         email: student.email,
  //         phone: student.phone || "",
  //         department: student.department || "",
  //         program: student.course || "",
  //         semester: String(student.semester || ""),
  //         section: student.section || "",
  //         status: student.isActive ? "Active" : "Inactive",
  //         dateOfBirth: student.dateOfBirth,
  //         gender: student.gender,
  //         admissionYear: student.admissionYear,
  //         address: student.address,
  //         user: student.user,
  //         _id: student._id,
  //       }));

  //       setStudentsList(formattedStudents);
  //     } catch (error) {
  //       console.error("Fetch Students Error:", error);
  //       setError(true);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchStudents();
  // }, []);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        setError(false);

        const data = await getStudents();

        if (!data.success) {
          throw new Error(
            data.message || "Failed to load students."
          );
        }

        const formattedStudents = data.students.map(
          (student) => ({
            id: student.studentId,
            name: student.name,
            email: student.email,
            phone: student.phone || "",
            department: student.department || "",
            program: student.course || "",
            semester: String(student.semester || ""),
            section: student.section || "",
            status: student.isActive
              ? "Active"
              : "Inactive",
            dateOfBirth: student.dateOfBirth,
            gender: student.gender,
            admissionYear: student.admissionYear,
            address: student.address,
            user: student.user,
            _id: student._id,
          })
        );

        setStudentsList(formattedStudents);
      } catch (error) {
        console.error(
          "Fetch Students Error:",
          error
        );

        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const filteredStudents = studentsList.filter((student) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      student.name.toLowerCase().includes(searchText) ||
      student.id.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText);

    const matchesDepartment =
      department === "All Departments" ||
      student.department === department;

    const matchesSemester =
      semester === "All Semesters" ||
      student.semester === semester;

    const matchesStatus =
      status === "All Status" ||
      student.status === status;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesSemester &&
      matchesStatus
    );
  });

  const sortedStudents = useMemo(() => {
    const sorted = [...filteredStudents];

    sorted.sort((a, b) => {
      const valueA = String(a[sortField] ?? "").toLowerCase();
      const valueB = String(b[sortField] ?? "").toLowerCase();

      if (valueA < valueB) {
        return sortOrder === "asc" ? -1 : 1;
      }

      if (valueA > valueB) {
        return sortOrder === "asc" ? 1 : -1;
      }

      return 0;
    });

    return sorted;
  }, [filteredStudents, sortField, sortOrder]);

  const totalPages = Math.ceil(
    filteredStudents.length / studentsPerPage
  );

  const startIndex =
    (currentPage - 1) * studentsPerPage;

  const currentStudents = sortedStudents.slice(
    startIndex,
    startIndex + studentsPerPage
  );

  const handleAddStudent = async (newStudent) => {
    try {
      const studentData = {
        studentId: newStudent.id,
        name: newStudent.name,
        email: newStudent.email,
        phone: newStudent.phone,
        dateOfBirth: newStudent.dateOfBirth,
        gender: newStudent.gender,
        department: newStudent.department,
        course: newStudent.program,
        semester: Number(newStudent.semester),
        section: newStudent.section,
        address: newStudent.address,
      };

      const data = await createStudent(studentData);

      if (!data.success) {
        throw new Error(
          data.message || "Failed to add student."
        );
      }

      setStudentsList((prev) => [
        {
          id: data.student.studentId,
          name: data.student.name,
          email: data.student.email,
          phone: data.student.phone || "",
          department: data.student.department || "",
          program: data.student.course || "",
          semester: String(data.student.semester || ""),
          section: data.student.section || "",
          status: data.student.isActive
            ? "Active"
            : "Inactive",
          dateOfBirth: data.student.dateOfBirth,
          gender: data.student.gender,
          admissionYear: data.student.admissionYear,
          address: data.student.address,
          user: data.student.user,
          _id: data.student._id,
        },
        ...prev,
      ]);

      setCurrentPage(1);
      setShowModal(false);

      showToast("Student added successfully!", "success");
    } catch (error) {
      console.error("Add Student Error:", error);

      showToast(
        error.message || "Failed to add student.",
        "error"
      );
    }
  };

  const handleUpdateStudent = async (updatedStudent) => {
    try {
      const studentData = {
        name: updatedStudent.name,
        email: updatedStudent.email,
        phone: updatedStudent.phone,
        dateOfBirth: updatedStudent.dateOfBirth,
        gender: updatedStudent.gender,
        department: updatedStudent.department,
        course: updatedStudent.program,
        semester: Number(updatedStudent.semester),
        address: updatedStudent.address,
        isActive: updatedStudent.status === "Active",
      };

      const data = await updateStudent(
        updatedStudent.id,
        studentData
      );

      if (!data.success) {
        throw new Error(
          data.message || "Failed to update student."
        );
      }

      setStudentsList((prev) =>
        prev.map((student) =>
          student.id === updatedStudent.id
            ? {
                ...student,
                ...updatedStudent,
                status: data.student.isActive
                  ? "Active"
                  : "Inactive",
              }
            : student
        )
      );

      setEditStudent(null);

      showToast(
        "Student updated successfully!",
        "success"
      );
    } catch (error) {
      console.error(
        "Update Student Error:",
        error
      );

      showToast(
        error.message || "Failed to update student.",
        "error"
      );
    }
  };

  const handleDelete = (student) => {
    setStudentToDelete(student);
  };

  const handleDeleteConfirmed = async () => {
    try {
      console.log(
        "Student selected for delete:",
        studentToDelete
      );

      if (!studentToDelete?._id) {
        showToast(
          "Student database ID is missing.",
          "error"
        );
        return;
      }

      await deleteStudent(studentToDelete._id);

      setStudentsList((prev) =>
        prev.filter(
          (student) =>
            student._id !== studentToDelete._id
        )
      );

      setStudentToDelete(null);

      showToast(
        "Student deleted successfully!",
        "success"
      );
    } catch (error) {
      console.error(
        "Delete Student Error:",
        error
      );

      showToast(
        error.message || "Failed to delete student.",
        "error"
      );
    }
  };

  const handleExportStudents = () => {
    if (filteredStudents.length === 0) {
      showToast("No student records available to export.", "warning");
      return;
    }

    const headers = [
      "Enrollment No.",
      "Name",
      "Email",
      "Phone",
      "Department",
      "Program",
      "Semester",
      "Section",
      "Status",
    ];

    const rows = filteredStudents.map((student) => [
      student.id,
      student.name,
      student.email,
      student.phone || "",
      student.department,
      student.program || "",
      student.semester,
      student.section || "",
      student.status,
    ]);

    const escapeCSVValue = (value) => {
      const text = String(value ?? "");

      if (
        text.includes(",") ||
        text.includes('"') ||
        text.includes("\n")
      ) {
        return `"${text.replace(/"/g, '""')}"`;
      }

      return text;
    };

    const csvContent = [
      headers.map(escapeCSVValue).join(","),
      ...rows.map((row) =>
        row.map(escapeCSVValue).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `students-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    showToast(
      `${filteredStudents.length} student record(s) exported successfully!`,
      "success"
    );
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleDepartmentChange = (e) => {
    setDepartment(e.target.value);
    setCurrentPage(1);
  };

  const handleSemesterChange = (e) => {
    setSemester(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="students-page">
      <div className="page-header">
        <div>
          <h1>Students</h1>
          <p>Manage university student records</p>
        </div>

        <div className="page-header-actions">
          <button
            className="secondary-button"
            onClick={handleExportStudents}
            disabled={loading || filteredStudents.length === 0}
          >
            ↓ Export CSV
          </button>

          <button
            className="primary-button"
            onClick={() => setShowModal(true)}
            disabled={loading}
          >
            + Add Student
          </button>
        </div>
      </div>

      <div className="student-toolbar">
        <select
          className="filter-select"
          value={sortField}
          onChange={(e) => {
            setSortField(e.target.value);
            setCurrentPage(1);
          }}
          disabled={loading}
        >
          <option value="name">Sort by Name</option>
          <option value="id">Sort by Enrollment No.</option>
          <option value="department">Sort by Department</option>
          <option value="semester">Sort by Semester</option>
          <option value="status">Sort by Status</option>
        </select>

        <select
          className="filter-select"
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value);
            setCurrentPage(1);
          }}
          disabled={loading}
        >
          <option value="asc">Ascending ↑</option>
          <option value="desc">Descending ↓</option>
        </select>

        <input
          type="text"
          placeholder="Search by name, email or enrollment number..."
          className="search-input"
          value={search}
          onChange={handleSearchChange}
          disabled={loading}
        />

        <select
          className="filter-select"
          value={department}
          onChange={handleDepartmentChange}
          disabled={loading}
        >
          <option>All Departments</option>
          <option>Computer Science</option>
          <option>Information Technology</option>
          <option>Electronics</option>
        </select>

        <select
          className="filter-select"
          value={semester}
          onChange={handleSemesterChange}
          disabled={loading}
        >
          <option>All Semesters</option>
          <option value="1">1st Semester</option>
          <option value="2">2th Semester</option>
          <option value="3">3rd Semester</option>
          <option value="4">4th Semester</option>
          <option value="5">5th Semester</option>
          <option value="6">6th Semester</option>
          <option value="7">7th Semester</option>
          <option value="8">8th Semester</option>
        </select>

        <select
          className="filter-select"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setCurrentPage(1);
          }}
          disabled={loading}
        >
          <option value="All Status">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {(search.trim() ||
        department !== "All Departments" ||
        semester !== "All Semesters" ||
        status !== "All Status") && (
        <div className="active-filters-bar">
          <div className="active-filters-left">
            <span className="active-filters-label">
              Active Filters:
            </span>

            {search.trim() && (
              <span className="filter-chip">
                Search: "{search.trim()}"
              </span>
            )}

            {department !== "All Departments" && (
              <span className="filter-chip">
                {department}
              </span>
            )}

            {semester !== "All Semesters" && (
              <span className="filter-chip">
                {semester} Semester
              </span>
            )}

            {status !== "All Status" && (
              <span className="filter-chip">
                {status}
              </span>
            )}
          </div>

          <button
            type="button"
            className="clear-filters-button"
            onClick={() => {
              setSearch("");
              setDepartment("All Departments");
              setSemester("All Semesters");
              setStatus("All Status");
              setCurrentPage(1);
            }}
          >
            Clear All
          </button>
        </div>
      )}

      <div className="student-table-card">
        <div className="table-header">
          <h2>Student Records</h2>

          {!loading && (
            <span>
              {filteredStudents.length} students
            </span>
          )}
        </div>

        {loading ? (
          <LoadingSpinner message="Loading student records..." />
        ) : error ? (
          <ErrorState
            title="Unable to load student records"
            message="Something went wrong while loading student data. Please try again."
            onRetry={() => {
              setError(false);
              setLoading(true);

              setTimeout(() => {
                setLoading(false);
              }, 700);
            }}
          />
        ) : filteredStudents.length === 0 ? (
          <EmptyState
            title="No students found"
            message="Try changing your search or filter criteria."
            actionLabel="Clear Filters"
            onAction={() => {
              setSearch("");
              setDepartment("All Departments");
              setSemester("All Semesters");
              setStatus("All Status");
              setCurrentPage(1);
              setSortField("name");
              setSortOrder("asc");
            }}
          />
        ) : (
          <>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Enrollment No.</th>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Semester</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentStudents.map((student, index) => (
                    <tr key={student.id}>
                      <td>{startIndex + index + 1}</td>
                      <td>{student.id}</td>

                      <td>
                        <div className="student-name">
                          <div className="student-avatar">
                            {student.name.charAt(0)}
                          </div>

                          {student.name}
                        </div>
                      </td>

                      <td>{student.email}</td>

                      <td>{student.department}</td>

                      <td>{student.semester}</td>

                      <td>
                        <span
                          className={
                            student.status === "Active"
                              ? "status active"
                              : "status inactive"
                          }
                        >
                          {student.status}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() =>
                              setSelectedStudent(student)
                            }
                          >
                            View
                          </button>

                          <button
                            onClick={() =>
                              setEditStudent(student)
                            }
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(student)
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <div className="pagination-info">
                Showing{" "}
                <strong>{startIndex + 1}</strong>
                {" - "}
                <strong>
                  {Math.min(
                    startIndex + studentsPerPage,
                    filteredStudents.length
                  )}
                </strong>
                {" of "}
                <strong>
                  {filteredStudents.length}
                </strong>
                {" students"}
              </div>

              <div className="pagination-controls">
                <button
                  className="pagination-button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage(currentPage - 1)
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
                    setCurrentPage(currentPage + 1)
                  }
                >
                  Next →
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {showModal && (
        <AddStudentModal
          onClose={() => setShowModal(false)}
          onAddStudent={handleAddStudent}
          existingStudents={studentsList}
        />
      )}

      {selectedStudent && (
        <StudentDetailsModal
          student={selectedStudent}
          onClose={() =>
            setSelectedStudent(null)
          }
        />
      )}

      {editStudent && (
        <AddStudentModal
          student={editStudent}
          onClose={() => setEditStudent(null)}
          onUpdateStudent={handleUpdateStudent}
          existingStudents={studentsList}
        />
      )}

      {studentToDelete && (
        <ConfirmDialog
          isOpen={true}
          title="Delete Student"
          message={`Are you sure you want to permanently delete ${studentToDelete.name}? This action cannot be undone.`}
          confirmText="Delete Student"
          cancelText="Cancel"
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setStudentToDelete(null)}
          danger={true}
        />
      )}
    </div>
  );
}

export default Students;