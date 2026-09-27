import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: "▦" },
    { path: "/students", label: "Students", icon: "👨‍🎓" },
    { path: "/users", label: "Users", icon: "👥" },
    { path: "/faculty", label: "Faculty", icon: "👨‍🏫" },
    { path: "/departments", label: "Departments", icon: "🏢" },
    { path: "/subjects", label: "Subjects", icon: "📚" },
    { path: "/attendance", label: "Attendance", icon: "✓" },
    { path: "/timetable", label: "Timetable", icon: "▤" },
    { path: "/exams", label: "Exams", icon: "📝" },
    { path: "/results", label: "Results", icon: "📊" },
    { path: "/fees", label: "Fees", icon: "₹" },
    { path: "/notices", label: "Notices", icon: "🔔" },
  ];

  const handleNavigation = () => {
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("demoLoggedIn");
    sessionStorage.removeItem("demoLoggedIn");

    setSidebarOpen(false);
    navigate("/login");
  };

  return (
    <div className="app-layout">
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="logo-section">
          <div className="logo-icon">U</div>

          <div>
            <div className="logo">SHARDA UNIVERSITY AGRA</div>
            {/* <span className="logo-subtitle">Management System</span> */}
          </div>

          <button
            className="mobile-close-button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <div className="sidebar-divider"></div>

        <nav className="sidebar-nav">
          <p className="menu-title">MAIN MENU</p>

          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={handleNavigation}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <NavLink
            to="/settings"
            onClick={handleNavigation}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="nav-icon">⚙</span>
            <span>Settings</span>
          </NavLink>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            <span className="nav-icon">↪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              ☰
            </button>

            <div>
              <h2>SHARDA UNIVERSITY AGRA</h2>
              {/* <p>Management Portal</p> */}
            </div>
          </div>

          <div className="topbar-right">
            <button
              className="notification-button"
              onClick={() =>
                alert("Notifications will appear here.")
              }
              aria-label="Notifications"
            >
              🔔
              <span className="notification-badge">3</span>
            </button>

            <div className="profile">
              <div className="profile-info">
                <strong>Admin User</strong>
                <span>Administrator</span>
              </div>

              <div className="profile-avatar">A</div>
            </div>
          </div>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default MainLayout;