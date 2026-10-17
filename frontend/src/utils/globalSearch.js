const searchData = [
  {
    type: "Student",
    title: "Student Management",
    description: "View and manage university student records",
    path: "/students",
    permission: "students",
    keywords: ["student", "students", "enrollment", "admission"],
  },
  {
    type: "Faculty",
    title: "Faculty Management",
    description: "View and manage faculty records",
    path: "/faculty",
    permission: "faculty",
    keywords: ["faculty", "teacher", "professor", "staff"],
  },
  {
    type: "Department",
    title: "Departments",
    description: "Manage university academic departments",
    path: "/departments",
    permission: "departments",
    keywords: ["department", "departments", "academic"],
  },
  {
    type: "Subject",
    title: "Subjects",
    description: "Manage subjects and academic courses",
    path: "/subjects",
    permission: "subjects",
    keywords: ["subject", "subjects", "course", "courses"],
  },
  {
    type: "Attendance",
    title: "Attendance",
    description: "Manage student attendance records",
    path: "/attendance",
    permission: "attendance",
    keywords: ["attendance", "present", "absent"],
  },
  {
    type: "Timetable",
    title: "Timetable",
    description: "View and manage class schedules",
    path: "/timetable",
    permission: "timetable",
    keywords: ["timetable", "schedule", "class", "lecture"],
  },
  {
    type: "Exam",
    title: "Examinations",
    description: "Manage examination schedules",
    path: "/exams",
    permission: "exams",
    keywords: ["exam", "exams", "examination", "test"],
  },
  {
    type: "Result",
    title: "Results",
    description: "View and manage examination results",
    path: "/results",
    permission: "results",
    keywords: ["result", "results", "marks", "grades"],
  },
  {
    type: "Fee",
    title: "Fee Management",
    description: "Manage student fees and payments",
    path: "/fees",
    permission: "fees",
    keywords: ["fee", "fees", "payment", "payments"],
  },
  {
    type: "Notice",
    title: "Notices",
    description: "Manage university announcements and notices",
    path: "/notices",
    permission: "notices",
    keywords: ["notice", "notices", "announcement", "announcements"],
  },
  {
    type: "User",
    title: "User Management",
    description: "Manage portal users and access",
    path: "/users",
    permission: "users",
    keywords: ["user", "users", "account", "accounts"],
  },
  {
    type: "Settings",
    title: "Settings",
    description: "Manage university portal settings",
    path: "/settings",
    permission: "settings",
    keywords: ["settings", "configuration", "preferences"],
  },
];

export function searchGlobal(query) {
  const searchText = query.toLowerCase().trim();

  if (!searchText) {
    return [];
  }

  return searchData.filter((item) => {
    const searchableText = [
      item.type,
      item.title,
      item.description,
      ...item.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(searchText);
  });
}

export default searchData;