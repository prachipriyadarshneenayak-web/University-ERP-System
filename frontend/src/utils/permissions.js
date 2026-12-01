const rolePermissions = {
  admin: [
    "dashboard",
    "students",
    "faculty",
    "departments",
    "programs",
    "schools",
    "subjects",
    "courses",
    "attendance",
    "timetable",
    "exams",
    "results",
    "fees",
    "notices",
    "users",
    "settings",
  ],

  faculty: [
    "dashboard",
    "courses",
    "students",
    "attendance",
    "timetable",
    "exams",
    "results",
    "notices",
    "settings",
  ],

  student: [
    "dashboard",
    "courses",
    "attendance",
    "timetable",
    "exams",
    "results",
    "fees",
    "notices",
    "settings",
  ],
};

export function hasPermission(role, permission) {
  const normalizedRole = String(role || "")
    .trim()
    .toLowerCase();

  return (
    rolePermissions[normalizedRole]?.includes(permission) ?? false
  );
}

export function getRolePermissions(role) {
  const normalizedRole = String(role || "")
    .trim()
    .toLowerCase();

  return rolePermissions[normalizedRole] || [];
}

export default rolePermissions;