import { useState } from "react";

function Timetable() {
  const [showModal, setShowModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [editClass, setEditClass] = useState(null);

  const [department, setDepartment] = useState("CSE");
  const [semester, setSemester] = useState("5");
  const [section, setSection] = useState("A");
  const [academicYear, setAcademicYear] =
    useState("2026-27");

  const [scheduleData, setScheduleData] = useState([
    {
      id: 1,
      day: "Monday",
      startTime: "09:00",
      endTime: "10:00",
      subject: "Data Structures",
      faculty: "Dr. Rahul Sharma",
      room: "CSE-301",
    },
    {
      id: 2,
      day: "Tuesday",
      startTime: "09:00",
      endTime: "10:00",
      subject: "DBMS",
      faculty: "Dr. Neha Verma",
      room: "CSE-302",
    },
    {
      id: 3,
      day: "Wednesday",
      startTime: "09:00",
      endTime: "10:00",
      subject: "Operating Systems",
      faculty: "Prof. Amit Kumar",
      room: "CSE-303",
    },
    {
      id: 4,
      day: "Thursday",
      startTime: "09:00",
      endTime: "10:00",
      subject: "Computer Networks",
      faculty: "Dr. Priya Singh",
      room: "CSE-304",
    },
    {
      id: 5,
      day: "Friday",
      startTime: "09:00",
      endTime: "10:00",
      subject: "Web Development",
      faculty: "Dr. Rahul Sharma",
      room: "Lab-01",
    },

    {
      id: 6,
      day: "Monday",
      startTime: "10:00",
      endTime: "11:00",
      subject: "DBMS",
      faculty: "Dr. Neha Verma",
      room: "CSE-302",
    },
    {
      id: 7,
      day: "Tuesday",
      startTime: "10:00",
      endTime: "11:00",
      subject: "Operating Systems",
      faculty: "Prof. Amit Kumar",
      room: "CSE-303",
    },
    {
      id: 8,
      day: "Wednesday",
      startTime: "10:00",
      endTime: "11:00",
      subject: "Data Structures",
      faculty: "Dr. Rahul Sharma",
      room: "CSE-301",
    },
    {
      id: 9,
      day: "Thursday",
      startTime: "10:00",
      endTime: "11:00",
      subject: "Web Development",
      faculty: "Dr. Rahul Sharma",
      room: "Lab-01",
    },
    {
      id: 10,
      day: "Friday",
      startTime: "10:00",
      endTime: "11:00",
      subject: "Computer Networks",
      faculty: "Dr. Priya Singh",
      room: "CSE-304",
    },

    {
      id: 11,
      day: "Monday",
      startTime: "11:00",
      endTime: "12:00",
      subject: "Computer Networks",
      faculty: "Dr. Priya Singh",
      room: "CSE-304",
    },
    {
      id: 12,
      day: "Tuesday",
      startTime: "11:00",
      endTime: "12:00",
      subject: "Web Development",
      faculty: "Dr. Rahul Sharma",
      room: "Lab-01",
    },
    {
      id: 13,
      day: "Wednesday",
      startTime: "11:00",
      endTime: "12:00",
      subject: "DBMS",
      faculty: "Dr. Neha Verma",
      room: "CSE-302",
    },
    {
      id: 14,
      day: "Thursday",
      startTime: "11:00",
      endTime: "12:00",
      subject: "Data Structures",
      faculty: "Dr. Rahul Sharma",
      room: "CSE-301",
    },
    {
      id: 15,
      day: "Friday",
      startTime: "11:00",
      endTime: "12:00",
      subject: "Operating Systems",
      faculty: "Prof. Amit Kumar",
      room: "CSE-303",
    },

    {
      id: 16,
      day: "Monday",
      startTime: "12:00",
      endTime: "13:00",
      subject: "Lunch Break",
      faculty: "",
      room: "",
    },
    {
      id: 17,
      day: "Tuesday",
      startTime: "12:00",
      endTime: "13:00",
      subject: "Lunch Break",
      faculty: "",
      room: "",
    },
    {
      id: 18,
      day: "Wednesday",
      startTime: "12:00",
      endTime: "13:00",
      subject: "Lunch Break",
      faculty: "",
      room: "",
    },
    {
      id: 19,
      day: "Thursday",
      startTime: "12:00",
      endTime: "13:00",
      subject: "Lunch Break",
      faculty: "",
      room: "",
    },
    {
      id: 20,
      day: "Friday",
      startTime: "12:00",
      endTime: "13:00",
      subject: "Lunch Break",
      faculty: "",
      room: "",
    },

    {
      id: 21,
      day: "Monday",
      startTime: "13:00",
      endTime: "14:00",
      subject: "Web Development",
      faculty: "Dr. Rahul Sharma",
      room: "Lab-01",
    },
    {
      id: 22,
      day: "Tuesday",
      startTime: "13:00",
      endTime: "14:00",
      subject: "Computer Networks",
      faculty: "Dr. Priya Singh",
      room: "CSE-304",
    },
    {
      id: 23,
      day: "Wednesday",
      startTime: "13:00",
      endTime: "14:00",
      subject: "Operating Systems",
      faculty: "Prof. Amit Kumar",
      room: "CSE-303",
    },
    {
      id: 24,
      day: "Thursday",
      startTime: "13:00",
      endTime: "14:00",
      subject: "DBMS",
      faculty: "Dr. Neha Verma",
      room: "CSE-302",
    },
    {
      id: 25,
      day: "Friday",
      startTime: "13:00",
      endTime: "14:00",
      subject: "Data Structures",
      faculty: "Dr. Rahul Sharma",
      room: "CSE-301",
    },
  ]);

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ];

  const timeSlots = [
    {
      start: "09:00",
      end: "10:00",
      label: "09:00 - 10:00",
    },
    {
      start: "10:00",
      end: "11:00",
      label: "10:00 - 11:00",
    },
    {
      start: "11:00",
      end: "12:00",
      label: "11:00 - 12:00",
    },
    {
      start: "12:00",
      end: "13:00",
      label: "12:00 - 01:00",
    },
    {
      start: "13:00",
      end: "14:00",
      label: "01:00 - 02:00",
    },
  ];

  const getClass = (day, startTime) => {
    return scheduleData.find(
      (item) =>
        item.day === day &&
        item.startTime === startTime
    );
  };

  const formatTime = (time) => {
    const [hour, minute] = time.split(":");
    const hourNumber = Number(hour);

    const suffix =
      hourNumber >= 12 ? "PM" : "AM";

    const formattedHour =
      hourNumber % 12 || 12;

    return `${formattedHour}:${minute} ${suffix}`;
  };

  // Add Schedule
  const handleAddSchedule = (e) => {
    e.preventDefault();

    const form = e.target;

    const newSchedule = {
      id: Date.now(),
      day: form.day.value,
      startTime: form.startTime.value,
      endTime: form.endTime.value,
      subject: form.subject.value,
      faculty: form.faculty.value,
      room: form.room.value,
    };

    setScheduleData((prev) => [
      ...prev,
      newSchedule,
    ]);

    setShowModal(false);

    alert("Class schedule added successfully!");
  };

  // Delete Schedule
  const handleDelete = (schedule) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${schedule.subject} schedule?`
    );

    if (confirmDelete) {
      setScheduleData((prev) =>
        prev.filter(
          (item) => item.id !== schedule.id
        )
      );

      setSelectedClass(null);

      alert("Schedule deleted successfully!");
    }
  };

  return (
    <div className="timetable-page">

      {/* Page Header */}
      <div className="page-header">

        <div>
          <h1>Timetable Management</h1>

          <p>
            Manage weekly class schedules and faculty assignments
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Add Schedule
        </button>

      </div>

      {/* Filters */}
      <div className="timetable-filters">

        <div className="form-field">
          <label>Department</label>

          <select
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value)
            }
          >
            <option value="CSE">
              Computer Science & Engineering
            </option>

            <option value="IT">
              Information Technology
            </option>

            <option value="ECE">
              Electronics & Communication
            </option>

            <option value="ME">
              Mechanical Engineering
            </option>
          </select>
        </div>

        <div className="form-field">
          <label>Semester</label>

          <select
            value={semester}
            onChange={(e) =>
              setSemester(e.target.value)
            }
          >
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
            <option value="6">Semester 6</option>
            <option value="7">Semester 7</option>
            <option value="8">Semester 8</option>
          </select>
        </div>

        <div className="form-field">
          <label>Section</label>

          <select
            value={section}
            onChange={(e) =>
              setSection(e.target.value)
            }
          >
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
        </div>

        <div className="form-field">
          <label>Academic Year</label>

          <select
            value={academicYear}
            onChange={(e) =>
              setAcademicYear(e.target.value)
            }
          >
            <option value="2026-27">
              2026 - 27
            </option>

            <option value="2027-28">
              2027 - 28
            </option>
          </select>
        </div>

      </div>

      {/* Timetable Card */}
      <div className="timetable-card">

        <div className="timetable-header">

          <div>
            <h2>Weekly Timetable</h2>

            <p>
              B.Tech CSE • Semester {semester} •
              Section {section} • {academicYear}
            </p>
          </div>

          <button
            className="secondary-button"
            onClick={() => window.print()}
          >
            Print Timetable
          </button>

        </div>

        <div className="timetable-wrapper">

          <table className="timetable-table">

            <thead>

              <tr>
                <th>Time</th>

                {days.map((day) => (
                  <th key={day}>{day}</th>
                ))}

              </tr>

            </thead>

            <tbody>

              {timeSlots.map((slot) => (

                <tr key={slot.start}>

                  <td className="time-cell">
                    <strong>
                      {slot.label}
                    </strong>
                  </td>

                  {days.map((day) => {

                    const classInfo = getClass(
                      day,
                      slot.start
                    );

                    if (!classInfo) {
                      return (
                        <td key={day}>
                          <div className="empty-class">
                            No Class
                          </div>
                        </td>
                      );
                    }

                    if (
                      classInfo.subject ===
                      "Lunch Break"
                    ) {
                      return (
                        <td key={day}>
                          <div className="break-cell">
                            Lunch Break
                          </div>
                        </td>
                      );
                    }

                    return (
                      <td key={day}>

                        <div
                          className="timetable-class"
                          onClick={() =>
                            setSelectedClass(
                              classInfo
                            )
                          }
                        >

                          <strong>
                            {classInfo.subject}
                          </strong>

                          <span>
                            {classInfo.faculty}
                          </span>

                          <small>
                            {classInfo.room}
                          </small>

                        </div>

                      </td>
                    );
                  })}

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Add Schedule Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Add Class Schedule</h2>

                <p>
                  Create a new timetable entry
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

            <form onSubmit={handleAddSchedule}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Department *</label>

                  <select
                    name="department"
                    defaultValue={department}
                    required
                  >
                    <option value="CSE">
                      CSE
                    </option>

                    <option value="IT">
                      IT
                    </option>

                    <option value="ECE">
                      ECE
                    </option>

                    <option value="ME">
                      ME
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Semester *</label>

                  <select
                    name="semester"
                    defaultValue={semester}
                    required
                  >
                    <option value="1">
                      Semester 1
                    </option>

                    <option value="2">
                      Semester 2
                    </option>

                    <option value="3">
                      Semester 3
                    </option>

                    <option value="4">
                      Semester 4
                    </option>

                    <option value="5">
                      Semester 5
                    </option>

                    <option value="6">
                      Semester 6
                    </option>

                    <option value="7">
                      Semester 7
                    </option>

                    <option value="8">
                      Semester 8
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Section *</label>

                  <select
                    name="section"
                    defaultValue={section}
                    required
                  >
                    <option value="A">
                      Section A
                    </option>

                    <option value="B">
                      Section B
                    </option>

                    <option value="C">
                      Section C
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Day *</label>

                  <select name="day" required>
                    <option value="">
                      Select Day
                    </option>

                    <option value="Monday">
                      Monday
                    </option>

                    <option value="Tuesday">
                      Tuesday
                    </option>

                    <option value="Wednesday">
                      Wednesday
                    </option>

                    <option value="Thursday">
                      Thursday
                    </option>

                    <option value="Friday">
                      Friday
                    </option>

                    <option value="Saturday">
                      Saturday
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Subject *</label>

                  <select
                    name="subject"
                    required
                  >
                    <option value="">
                      Select Subject
                    </option>

                    <option>
                      Data Structures
                    </option>

                    <option>
                      DBMS
                    </option>

                    <option>
                      Operating Systems
                    </option>

                    <option>
                      Computer Networks
                    </option>

                    <option>
                      Web Development
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Faculty *</label>

                  <select
                    name="faculty"
                    required
                  >
                    <option value="">
                      Select Faculty
                    </option>

                    <option>
                      Dr. Rahul Sharma
                    </option>

                    <option>
                      Dr. Neha Verma
                    </option>

                    <option>
                      Prof. Amit Kumar
                    </option>

                    <option>
                      Dr. Priya Singh
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Start Time *</label>

                  <input
                    name="startTime"
                    type="time"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>End Time *</label>

                  <input
                    name="endTime"
                    type="time"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Room Number *</label>

                  <input
                    name="room"
                    type="text"
                    placeholder="e.g. CSE-301"
                    required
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
                  Add Schedule
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* View Class Modal */}
      {selectedClass && (
        <div className="modal-overlay">

          <div className="student-details-modal">

            <div className="modal-header">

              <div>
                <h2>Class Details</h2>

                <p>
                  Complete schedule information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedClass(null)
                }
              >
                ×
              </button>

            </div>

            <div className="student-profile-header">

              <div className="large-student-avatar">
                {selectedClass.subject
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="student-profile-info">

                <h3>
                  {selectedClass.subject}
                </h3>

                <p>
                  {selectedClass.day} •{" "}
                  {formatTime(
                    selectedClass.startTime
                  )} -{" "}
                  {formatTime(
                    selectedClass.endTime
                  )}
                </p>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Class Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Subject</span>

                  <strong>
                    {selectedClass.subject}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Faculty</span>

                  <strong>
                    {selectedClass.faculty}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Day</span>

                  <strong>
                    {selectedClass.day}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Time</span>

                  <strong>
                    {formatTime(
                      selectedClass.startTime
                    )}{" "}
                    -{" "}
                    {formatTime(
                      selectedClass.endTime
                    )}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Room</span>

                  <strong>
                    {selectedClass.room}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Department</span>

                  <strong>
                    {department}
                  </strong>
                </div>

              </div>

            </div>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() =>
                  setSelectedClass(null)
                }
              >
                Close
              </button>

              <button
                className="primary-button"
                onClick={() => {
                  setEditClass(selectedClass);
                  setSelectedClass(null);
                }}
              >
                Edit Schedule
              </button>

              <button
                className="cancel-button"
                onClick={() =>
                  handleDelete(selectedClass)
                }
              >
                Delete
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Edit Schedule Modal */}
      {editClass && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Edit Class Schedule</h2>

                <p>
                  Update timetable information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setEditClass(null)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const form = e.target;

                const updatedClass = {
                  ...editClass,
                  day: form.day.value,
                  startTime:
                    form.startTime.value,
                  endTime:
                    form.endTime.value,
                  subject:
                    form.subject.value,
                  faculty:
                    form.faculty.value,
                  room:
                    form.room.value,
                };

                setScheduleData((prev) =>
                  prev.map((item) =>
                    item.id === editClass.id
                      ? updatedClass
                      : item
                  )
                );

                setEditClass(null);

                alert(
                  "Schedule updated successfully!"
                );
              }}
            >

              <div className="form-grid">

                <div className="form-field">
                  <label>Day *</label>

                  <select
                    name="day"
                    defaultValue={editClass.day}
                    required
                  >
                    <option value="Monday">
                      Monday
                    </option>

                    <option value="Tuesday">
                      Tuesday
                    </option>

                    <option value="Wednesday">
                      Wednesday
                    </option>

                    <option value="Thursday">
                      Thursday
                    </option>

                    <option value="Friday">
                      Friday
                    </option>

                    <option value="Saturday">
                      Saturday
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Subject *</label>

                  <select
                    name="subject"
                    defaultValue={editClass.subject}
                    required
                  >
                    <option>
                      Data Structures
                    </option>

                    <option>
                      DBMS
                    </option>

                    <option>
                      Operating Systems
                    </option>

                    <option>
                      Computer Networks
                    </option>

                    <option>
                      Web Development
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Faculty *</label>

                  <select
                    name="faculty"
                    defaultValue={editClass.faculty}
                    required
                  >
                    <option>
                      Dr. Rahul Sharma
                    </option>

                    <option>
                      Dr. Neha Verma
                    </option>

                    <option>
                      Prof. Amit Kumar
                    </option>

                    <option>
                      Dr. Priya Singh
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Start Time *</label>

                  <input
                    name="startTime"
                    type="time"
                    defaultValue={
                      editClass.startTime
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>End Time *</label>

                  <input
                    name="endTime"
                    type="time"
                    defaultValue={
                      editClass.endTime
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Room Number *</label>

                  <input
                    name="room"
                    defaultValue={
                      editClass.room
                    }
                    required
                  />
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setEditClass(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Update Schedule
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Timetable;