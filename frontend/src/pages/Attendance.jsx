import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const getAttendanceSelection = () => {
  try {
    return (
      JSON.parse(sessionStorage.getItem("attendanceSelection")) || {}
    );
  } catch {
    return {};
  }
};

const savedSelection = getAttendanceSelection();

const schoolData = {
  "School of Engineering & Technology": {
    years: ["2024-25", "2025-26", "2026-27"],
    programs: {
      "B.Tech Computer Science & Engineering": [
        "Data Structures & Algorithms",
        "Database Management System",
        "Operating Systems",
        "Computer Networks",
      ],
      "B.Tech Information Technology": [
        "Web Technologies",
        "Database Management System",
        "Operating Systems",
        "Computer Networks",
      ],
      "B.Tech Electronics & Communication": [
        "Digital Electronics",
        "Signals & Systems",
        "Microprocessors",
        "Communication Systems",
      ],
      "B.Tech Mechanical Engineering": [
        "Engineering Mechanics",
        "Thermodynamics",
        "Fluid Mechanics",
        "Machine Design",
      ],
    },
  },

  "School of Computer Science": {
    years: ["2024-25", "2025-26", "2026-27"],
    programs: {
      BCA: [
        "Programming in C",
        "Database Management System",
        "Web Development",
        "Computer Networks",
      ],
      MCA: [
        "Advanced Data Structures",
        "Cloud Computing",
        "Artificial Intelligence",
        "Software Engineering",
      ],
    },
  },

  "School of Management": {
    years: ["2024-25", "2025-26", "2026-27"],
    programs: {
      BBA: [
        "Principles of Management",
        "Business Economics",
        "Financial Management",
        "Marketing Management",
      ],
      MBA: [
        "Strategic Management",
        "Financial Management",
        "Human Resource Management",
        "Business Analytics",
      ],
    },
  },

  "School of Pharmacy": {
    years: ["2024-25", "2025-26", "2026-27"],
    programs: {
      "B.Pharm": [
        "Pharmacology",
        "Pharmaceutics",
        "Pharmaceutical Chemistry",
        "Human Anatomy",
      ],
    },
  },
};

const initialStudents = [
  {
    id: "SU2026001",
    name: "Aarav Sharma",
    rollNo: "01",
    status: "Present",
  },
  {
    id: "SU2026002",
    name: "Priya Verma",
    rollNo: "02",
    status: "Present",
  },
  {
    id: "SU2026003",
    name: "Rahul Kumar",
    rollNo: "03",
    status: "Absent",
  },
  {
    id: "SU2026004",
    name: "Ananya Singh",
    rollNo: "04",
    status: "Present",
  },
  {
    id: "SU2026005",
    name: "Rohan Gupta",
    rollNo: "05",
    status: "Present",
  },
  {
    id: "SU2026006",
    name: "Sneha Sharma",
    rollNo: "06",
    status: "Present",
  },
  {
    id: "SU2026007",
    name: "Karan Verma",
    rollNo: "07",
    status: "Absent",
  },
  {
    id: "SU2026008",
    name: "Simran Gupta",
    rollNo: "08",
    status: "Present",
  },
];

function Attendance() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const { token } = useAuth();

  // Database data
  const [dbStudents, setDbStudents] = useState([]);
  const [dbCourses, setDbCourses] = useState([]);
  const [dbFaculty, setDbFaculty] = useState([]);

  const [loadingData, setLoadingData] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState("");
  
  useEffect(() => {
    const fetchAttendanceData = async () => {
      if (!token) return;

      try {
        setLoadingData(true);

        const headers = {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        };

        const [studentsRes, coursesRes, facultyRes] = await Promise.all([
          fetch("http://localhost:5000/api/students", { headers }),
          fetch("http://localhost:5000/api/courses", { headers }),
          fetch("http://localhost:5000/api/faculty", { headers }),
        ]);

        if (!studentsRes.ok || !coursesRes.ok || !facultyRes.ok) {
          throw new Error("Failed to fetch attendance data");
        }

        const studentsData = await studentsRes.json();
        const coursesData = await coursesRes.json();
        const facultyData = await facultyRes.json();

        setDbStudents(
          (studentsData.students || []).filter(
            (student) => student.isActive !== false
          )
        );

        setDbCourses(
          (coursesData.courses || []).filter(
            (course) => course.isActive !== false
          )
        );

        setDbFaculty(
          (facultyData.faculty || []).filter(
            (faculty) => faculty.isActive !== false
          )
        );

      } catch (error) {
        console.error("Attendance data error:", error);
        showToast("Unable to load attendance data", "error");
      } finally {
        setLoadingData(false);
      }
    };

    fetchAttendanceData();
  }, [token]);

  // Current route
  const currentPath = location.pathname;

  // Attendance steps
  const attendanceSteps = [
    {
      number: 1,
      label: "School",
      path: "/attendance",
    },
    {
      number: 2,
      label: "Academic Year",
      path: "/attendance/year",
    },
    {
      number: 3,
      label: "Program",
      path: "/attendance/program",
    },
    {
      number: 4,
      label: "Course",
      path: "/attendance/course",
    },
    {
      number: 5,
      label: "Attendance",
      path: "/attendance/mark",
    },
  ];

  const currentStep =
    attendanceSteps.findIndex(
      (item) => item.path === currentPath
    ) + 1;

  // Selected values
  const [selectedSchool, setSelectedSchool] = useState(
    location.state?.school ||
      savedSelection.school ||
      ""
  );

  const [selectedYear, setSelectedYear] = useState(
    location.state?.year ||
      savedSelection.year ||
      ""
  );

  const [selectedProgram, setSelectedProgram] = useState(
    location.state?.program ||
      savedSelection.program ||
      ""
  );

  const [selectedCourse, setSelectedCourse] = useState(
    location.state?.course ||
      savedSelection.course ||
      ""
  );

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [students, setStudents] = useState(
    initialStudents
  );
  
  useEffect(() => {
    if (dbStudents.length > 0) {
      const formattedStudents = dbStudents.map((student) => ({
        id: student._id,
        studentId: student.studentId,
        rollNo: student.studentId,
        name: student.name,
        status: "Present",
      }));

      setStudents(formattedStudents);
    }
  }, [dbStudents]);

  useEffect(() => {
    const loadSavedAttendance = async () => {
      if (!token || !selectedDate || dbStudents.length === 0) {
        return;
      }

      const courseRecord = dbCourses.find(
        (course) =>
          course.courseCode === "CSE501" &&
          course.courseName === "ADBMS"
      );

      if (!courseRecord) return;

      try {
        const response = await fetch(
          `http://localhost:5000/api/attendance/date/${selectedDate}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load saved attendance");
        }

        const data = await response.json();

        const savedRecords = (data.attendance || []).filter(
          (record) =>
            record.course?.courseCode === courseRecord.courseCode
        );

        const attendanceMap = new Map(
          savedRecords.map((record) => [
            record.student?._id,
            record.status,
          ])
        );

        setStudents((previousStudents) =>
          previousStudents.map((student) => ({
            ...student,
            status:
              attendanceMap.get(student.id) || "Present",
          }))
        );
      } catch (error) {
        console.error("Load attendance error:", error);
        showToast("Unable to load saved attendance.", "error");
      }
    };

    loadSavedAttendance();
  }, [token, selectedDate, dbStudents, dbCourses]);


  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const studentsPerPage = 5;

  // Save selection
  const saveSelection = (data) => {
    sessionStorage.setItem(
      "attendanceSelection",
      JSON.stringify(data)
    );
  };

  // School information
  const schoolInfo = selectedSchool
    ? schoolData[selectedSchool]
    : null;

  const availableYears =
    schoolInfo?.years || [];

  const availablePrograms = schoolInfo
    ? Object.keys(schoolInfo.programs)
    : [];

  const availableCourses =
    selectedSchool && selectedProgram
      ? schoolData[selectedSchool].programs[
          selectedProgram
        ] || []
      : [];

  // ------------------------------------------------
  // STEP NAVIGATION
  // ------------------------------------------------

  const goToStep = (step) => {
    if (step > currentStep) {
      return;
    }

    navigate(
      attendanceSteps[step - 1].path,
      {
        state: {
          school: selectedSchool,
          year: selectedYear,
          program: selectedProgram,
          course: selectedCourse,
        },
      }
    );
  };

  const goToSchool = () => {
    navigate("/attendance");
  };

  const goToYear = () => {
    if (!selectedSchool) {
      showToast(
        "Please select a school first.",
        "warning"
      );
      return;
    }

    saveSelection({
      school: selectedSchool,
    });

    navigate("/attendance/year", {
      state: {
        school: selectedSchool,
      },
    });
  };

  const goToProgram = () => {
    if (!selectedYear) {
      showToast(
        "Please select an academic year.",
        "warning"
      );
      return;
    }

    saveSelection({
      school: selectedSchool,
      year: selectedYear,
    });

    navigate("/attendance/program", {
      state: {
        school: selectedSchool,
        year: selectedYear,
      },
    });
  };

  const goToCourse = () => {
    if (!selectedProgram) {
      showToast(
        "Please select a program.",
        "warning"
      );
      return;
    }

    saveSelection({
      school: selectedSchool,
      year: selectedYear,
      program: selectedProgram,
    });

    navigate("/attendance/course", {
      state: {
        school: selectedSchool,
        year: selectedYear,
        program: selectedProgram,
      },
    });
  };

  const goToMarkAttendance = () => {
    if (!selectedCourse) {
      showToast(
        "Please select a course.",
        "warning"
      );
      return;
    }

    saveSelection({
      school: selectedSchool,
      year: selectedYear,
      program: selectedProgram,
      course: selectedCourse,
    });

    navigate("/attendance/mark", {
      state: {
        school: selectedSchool,
        year: selectedYear,
        program: selectedProgram,
        course: selectedCourse,
      },
    });
  };

  // ------------------------------------------------
  // ATTENDANCE FUNCTIONS
  // ------------------------------------------------

  const updateAttendance = (id, status) => {
    setStudents((previousStudents) =>
      previousStudents.map((student) =>
        student.id === id
          ? {
              ...student,
              status,
            }
          : student
      )
    );
  };

  const markAllPresent = () => {
    setStudents((previousStudents) =>
      previousStudents.map((student) => ({
        ...student,
        status: "Present",
      }))
    );

    showToast(
      "All students marked Present.",
      "success"
    );
  };

  const markAllAbsent = () => {
    setStudents((previousStudents) =>
      previousStudents.map((student) => ({
        ...student,
        status: "Absent",
      }))
    );

    showToast(
      "All students marked Absent.",
      "warning"
    );
  };

  
  const saveAttendance = async () => {
    if (!token) {
      showToast("Please login again.", "error");
      return;
    }

    if (!selectedFaculty) {
      showToast("Please select faculty.", "warning");
      return;
    }

    const courseRecord = dbCourses.find(
      (course) =>
        course.courseCode === "CSE501" &&
        course.courseName === "ADBMS"
    );

    if (!courseRecord) {
      showToast("ADBMS course not found in database.", "error");
      return;
    }

    try {
      const presentCount = students.filter(
        (student) => student.status === "Present"
      ).length;

      const absentCount = students.filter(
        (student) => student.status === "Absent"
      ).length;

      const responses = await Promise.all(
        students.map((student) =>
          fetch("http://localhost:5000/api/attendance", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              student: student.id,
              course: courseRecord.courseCode,
              faculty: selectedFaculty,
              date: selectedDate,
              status: student.status,
            }),
          })
        )
      );

      const failedResponse = responses.find(
        (response) => !response.ok
      );

      if (failedResponse) {
        throw new Error("Some attendance records could not be saved.");
      }

      showToast(
        `Attendance saved successfully. Present: ${presentCount}, Absent: ${absentCount}`,
        "success"
      );
    } catch (error) {
      console.error("Save attendance error:", error);
      showToast(error.message || "Unable to save attendance.", "error");
    }
  };

  // ------------------------------------------------
  // SEARCH
  // ------------------------------------------------

  const filteredStudents = students.filter(
    (student) =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      student.id
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      student.rollNo
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  // ------------------------------------------------
  // PAGINATION
  // ------------------------------------------------

  const totalPages = Math.ceil(
    filteredStudents.length /
      studentsPerPage
  );

  const startIndex =
    (currentPage - 1) *
    studentsPerPage;

  const paginatedStudents =
    filteredStudents.slice(
      startIndex,
      startIndex + studentsPerPage
    );

  const presentCount = students.filter(
    (student) => student.status === "Present"
  ).length;

  const absentCount = students.filter(
    (student) => student.status === "Absent"
  ).length;

  const totalStudents = students.length;

  const attendancePercentage =
    totalStudents > 0
      ? Math.round(
          (presentCount / totalStudents) *
            100
        )
      : 0;

  // ------------------------------------------------
  // PROGRESS INDICATOR
  // ------------------------------------------------

  const ProgressIndicator = () => (
    <div className="attendance-progress">
      {attendanceSteps.map((item) => (
        <button
          key={item.number}
          type="button"
          className={`attendance-step ${
            item.number <= currentStep
              ? "active"
              : ""
          } ${
            item.number < currentStep
              ? "completed"
              : ""
          }`}
          onClick={() =>
            goToStep(item.number)
          }
          disabled={
            item.number > currentStep
          }
        >
          <span className="attendance-step-number">
            {item.number < currentStep
              ? "✓"
              : item.number}
          </span>

          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );

  // ------------------------------------------------
  // SCHOOL PAGE
  // ------------------------------------------------

  if (currentPath === "/attendance") {
    return (
      <div className="page-container">
        <ProgressIndicator />

        <div className="page-header">
          <div>
            <h1>Attendance</h1>
            <p>
              Select a school to manage
              student attendance.
            </p>
          </div>
        </div>

        <div className="attendance-selection-card">
          <div className="attendance-selection-header">
            <div>
              <span className="selection-step-label">
                Step 1 of 5
              </span>
              <h2>Select School</h2>
              <p>
                Choose the school for which
                you want to manage attendance.
              </p>
            </div>
          </div>

          <div className="attendance-option-grid">
            {Object.keys(schoolData).map(
              (school) => (
                <button
                  key={school}
                  type="button"
                  className={`attendance-option-card ${
                    selectedSchool === school
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedSchool(
                      school
                    );
                    setSelectedYear("");
                    setSelectedProgram("");
                    setSelectedCourse("");
                  }}
                >
                  <div className="attendance-option-icon">
                    🏫
                  </div>

                  <div>
                    <h3>{school}</h3>
                    <p>
                      {Object.keys(
                        schoolData[school]
                          .programs
                      ).length}{" "}
                      Programs
                    </p>
                  </div>

                  <span className="option-arrow">
                    →
                  </span>
                </button>
              )
            )}
          </div>

          <div className="attendance-selection-actions">
            <button
              type="button"
              className="primary-button"
              onClick={goToYear}
              disabled={!selectedSchool}
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------
  // ACADEMIC YEAR PAGE
  // ------------------------------------------------

  if (currentPath === "/attendance/year") {
    return (
      <div className="page-container">
        <ProgressIndicator />

        <div className="page-header">
          <div>
            <h1>Academic Year</h1>
            <p>
              Select the academic year.
            </p>
          </div>
        </div>

        <div className="attendance-selection-card">
          <div className="attendance-selection-header">
            <div>
              <span className="selection-step-label">
                Step 2 of 5
              </span>

              <h2>
                Select Academic Year
              </h2>

              <p>
                School:{" "}
                <strong>
                  {selectedSchool}
                </strong>
              </p>
            </div>
          </div>

          <div className="attendance-option-grid">
            {availableYears.map(
              (year) => (
                <button
                  key={year}
                  type="button"
                  className={`attendance-option-card ${
                    selectedYear === year
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedYear(year);
                    setSelectedProgram("");
                    setSelectedCourse("");
                  }}
                >
                  <div className="attendance-option-icon">
                    📅
                  </div>

                  <div>
                    <h3>{year}</h3>
                    <p>
                      Academic Session
                    </p>
                  </div>

                  <span className="option-arrow">
                    →
                  </span>
                </button>
              )
            )}
          </div>

          <div className="attendance-selection-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={goToSchool}
            >
              ← Back
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={goToProgram}
              disabled={!selectedYear}
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------
  // PROGRAM PAGE
  // ------------------------------------------------

  if (
    currentPath ===
    "/attendance/program"
  ) {
    return (
      <div className="page-container">
        <ProgressIndicator />

        <div className="page-header">
          <div>
            <h1>Program</h1>
            <p>
              Select the academic program.
            </p>
          </div>
        </div>

        <div className="attendance-selection-card">
          <div className="attendance-selection-header">
            <div>
              <span className="selection-step-label">
                Step 3 of 5
              </span>

              <h2>Select Program</h2>

              <p>
                {selectedSchool} •{" "}
                {selectedYear}
              </p>
            </div>
          </div>

          <div className="attendance-option-grid">
            {availablePrograms.map(
              (program) => (
                <button
                  key={program}
                  type="button"
                  className={`attendance-option-card ${
                    selectedProgram ===
                    program
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedProgram(
                      program
                    );
                    setSelectedCourse("");
                  }}
                >
                  <div className="attendance-option-icon">
                    🎓
                  </div>

                  <div>
                    <h3>{program}</h3>
                    <p>
                      {
                        schoolData[
                          selectedSchool
                        ].programs[program]
                          .length
                      }{" "}
                      Courses
                    </p>
                  </div>

                  <span className="option-arrow">
                    →
                  </span>
                </button>
              )
            )}
          </div>

          <div className="attendance-selection-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() =>
                navigate(
                  "/attendance/year",
                  {
                    state: {
                      school:
                        selectedSchool,
                    },
                  }
                )
              }
            >
              ← Back
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={goToCourse}
              disabled={!selectedProgram}
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------
  // COURSE PAGE
  // ------------------------------------------------

  if (
    currentPath ===
    "/attendance/course"
  ) {
    return (
      <div className="page-container">
        <ProgressIndicator />

        <div className="page-header">
          <div>
            <h1>Course</h1>
            <p>
              Select the course for
              attendance.
            </p>
          </div>
        </div>

        <div className="attendance-selection-card">
          <div className="attendance-selection-header">
            <div>
              <span className="selection-step-label">
                Step 4 of 5
              </span>

              <h2>Select Course</h2>

              <p>
                {selectedProgram} •{" "}
                {selectedYear}
              </p>
            </div>
          </div>

          <div className="attendance-option-grid">
            {availableCourses.map(
              (course) => (
                <button
                  key={course}
                  type="button"
                  className={`attendance-option-card ${
                    selectedCourse ===
                    course
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    setSelectedCourse(
                      course
                    )
                  }
                >
                  <div className="attendance-option-icon">
                    📚
                  </div>

                  <div>
                    <h3>{course}</h3>
                    <p>
                      Attendance Course
                    </p>
                  </div>

                  <span className="option-arrow">
                    →
                  </span>
                </button>
              )
            )}
          </div>

          <div className="attendance-selection-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() =>
                navigate(
                  "/attendance/program",
                  {
                    state: {
                      school:
                        selectedSchool,
                      year: selectedYear,
                    },
                  }
                )
              }
            >
              ← Back
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={goToMarkAttendance}
              disabled={!selectedCourse}
            >
              Mark Attendance →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------
  // MARK ATTENDANCE PAGE
  // ------------------------------------------------

  if (
    currentPath ===
    "/attendance/mark"
  ) {
    return (
      <div className="page-container">
        <ProgressIndicator />

        <div className="page-header">
          <div>
            <h1>Mark Attendance</h1>
            <p>
              Mark attendance for the
              selected course.
            </p>
          </div>
        </div>

        {/* Selected Context */}
        <div className="attendance-context-card">
          <div>
            <span>School</span>
            <strong>
              {selectedSchool}
            </strong>
          </div>

          <div>
            <span>Academic Year</span>
            <strong>
              {selectedYear}
            </strong>
          </div>

          <div>
            <span>Program</span>
            <strong>
              {selectedProgram}
            </strong>
          </div>

          <div>
            <span>Course</span>
            <strong>
              {selectedCourse}
            </strong>
          </div>
        </div>

        
        {/* Attendance Controls */}
        <div className="attendance-control-bar">
          <div className="attendance-date-control">
            <label>Attendance Date</label>

            <input
              type="date"
              value={selectedDate}
              onChange={(event) =>
                setSelectedDate(event.target.value)
              }
            />
          </div>

          {/* Faculty Selection */}
          <div className="attendance-date-control">
            <label>Select Faculty</label>

            <select
              value={selectedFaculty}
              onChange={(event) =>
                setSelectedFaculty(event.target.value)
              }
            >
              <option value="">Select Faculty</option>

              {dbFaculty.map((faculty) => (
                <option
                  key={faculty._id}
                  value={faculty.facultyId}
                >
                  {faculty.name} ({faculty.facultyId})
                </option>
              ))}
            </select>
          </div>

          <div className="attendance-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={markAllPresent}
            >
              Mark All Present
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={markAllAbsent}
            >
              Mark All Absent
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={saveAttendance}
            >
              Save Attendance
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="attendance-stats">
          <div className="stat-card">
            <span>Total Students</span>
            <strong>
              {totalStudents}
            </strong>
          </div>

          <div className="stat-card">
            <span>Present</span>
            <strong>
              {presentCount}
            </strong>
          </div>

          <div className="stat-card">
            <span>Absent</span>
            <strong>
              {absentCount}
            </strong>
          </div>

          <div className="stat-card">
            <span>Attendance</span>
            <strong>
              {attendancePercentage}%
            </strong>
          </div>
        </div>

        {/* Search */}
        <div className="attendance-search">
          <input
            type="text"
            placeholder="Search by name, student ID or roll number..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {/* Students Table */}
        <div className="table-card">
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Roll No.</th>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Attendance Status</th>
                </tr>
              </thead>

              <tbody>
                {paginatedStudents.length >
                0 ? (
                  paginatedStudents.map(
                    (student) => (
                      <tr
                        key={student.id}
                      >
                        <td>
                          {
                            student.rollNo
                          }
                        </td>

                        <td>
                          {student.studentId}
                        </td>

                        <td>
                          <strong>
                            {
                              student.name
                            }
                          </strong>
                        </td>

                        <td>
                          <div className="attendance-status-buttons">
                            <button
                              type="button"
                              className={`attendance-status-button present ${
                                student.status ===
                                "Present"
                                  ? "selected"
                                  : ""
                              }`}
                              onClick={() =>
                                updateAttendance(
                                  student.id,
                                  "Present"
                                )
                              }
                            >
                              ✓ Present
                            </button>

                            <button
                              type="button"
                              className={`attendance-status-button absent ${
                                student.status ===
                                "Absent"
                                  ? "selected"
                                  : ""
                              }`}
                              onClick={() =>
                                updateAttendance(
                                  student.id,
                                  "Absent"
                                )
                              }
                            >
                              ✕ Absent
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  )
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      style={{
                        textAlign: "center",
                        padding: "40px",
                        color: "#6b7280",
                      }}
                    >
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                disabled={
                  currentPage === 1
                }
                onClick={() =>
                  setCurrentPage(
                    (page) =>
                      page - 1
                  )
                }
              >
                ← Previous
              </button>

              <span>
                Page {currentPage} of{" "}
                {totalPages}
              </span>

              <button
                type="button"
                disabled={
                  currentPage ===
                  totalPages
                }
                onClick={() =>
                  setCurrentPage(
                    (page) =>
                      page + 1
                  )
                }
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ------------------------------------------------
  // FALLBACK
  // ------------------------------------------------

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Attendance</h1>
          <p>
            Attendance page not found.
          </p>
        </div>
      </div>

      <button
        type="button"
        className="primary-button"
        onClick={goToSchool}
      >
        Go to Attendance
      </button>
    </div>
  );
}

export default Attendance;