
import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { hasPermission } from "../utils/permissions";
import { searchGlobal } from "../utils/globalSearch";
import notificationData from "../services/notificationData";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const notificationStorageKey = `erp_notifications_${
    user?.id || user?._id || user?.email || user?.role || "guest"
  }`;

  const [notifications, setNotifications] = useState([]);
  const [notificationsLoadedForKey, setNotificationsLoadedForKey] =
    useState("");

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const searchRef = useRef(null);

  // Load notifications for the current user before saving them.
  useEffect(() => {
    let loadedNotifications;

    try {
      const savedNotifications = localStorage.getItem(
        notificationStorageKey
      );

      if (savedNotifications !== null) {
        const parsedNotifications = JSON.parse(savedNotifications);

        if (!Array.isArray(parsedNotifications)) {
          throw new Error("Saved notifications data is invalid.");
        }

        loadedNotifications = parsedNotifications;
      } else {
        loadedNotifications = notificationData.map((notification) => ({
          ...notification,
        }));
      }
    } catch (error) {
      console.error("Unable to load notifications:", error);

      loadedNotifications = notificationData.map((notification) => ({
        ...notification,
      }));
    }

    setNotifications(loadedNotifications);
    setNotificationsLoadedForKey(notificationStorageKey);
  }, [notificationStorageKey]);

  // Save only after notifications for the current user have loaded.
  useEffect(() => {
    if (notificationsLoadedForKey !== notificationStorageKey) {
      return;
    }

    try {
      localStorage.setItem(
        notificationStorageKey,
        JSON.stringify(notifications)
      );
    } catch (error) {
      console.error("Unable to save notifications:", error);
    }
  }, [
    notifications,
    notificationStorageKey,
    notificationsLoadedForKey,
  ]);

  const unreadNotifications = notifications.filter(
    (notification) => notification.unread
  ).length;

  const handleMarkAllRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  const handleNotificationClick = (notificationId) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  // Global search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const results = searchGlobal(searchQuery).filter((result) =>
      hasPermission(user?.role, result.permission)
    );

    setSearchResults(results);
  }, [searchQuery, user?.role]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: "▦", permission: "dashboard" },
    { path: "/students", label: "Students", icon: "👨‍🎓", permission: "students" },
    { path: "/users", label: "Users", icon: "👥", permission: "users" },
    { path: "/faculty", label: "Faculty", icon: "👨‍🏫", permission: "faculty" },
    { path: "/departments", label: "Departments", icon: "🏢", permission: "departments" },
    { path: "/programs", label: "Programs", icon: "🎓", permission: "programs" },
    { path: "/schools", label: "Schools", icon: "🏛️", permission: "schools" },
    { path: "/course", label: "Courses", icon: "📖", permission: "courses" },
    { path: "/subjects", label: "Subjects", icon: "📚", permission: "subjects" },
    { path: "/attendance", label: "Attendance", icon: "✓", permission: "attendance" },
    { path: "/attendance-history", label: "Attendance History", icon: "📋", permission: "attendance" },
    { path: "/timetable", label: "Timetable", icon: "▤", permission: "timetable" },
    { path: "/exams", label: "Exams", icon: "📝", permission: "exams" },
    { path: "/results", label: "Results", icon: "📊", permission: "results" },
    { path: "/fees", label: "Fees", icon: "₹", permission: "fees" },
    { path: "/notices", label: "Notices", icon: "🔔", permission: "notices" },
  ];

  const handleNavigation = () => {
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    logout();
    setSidebarOpen(false);
    setShowProfileMenu(false);
    setShowNotifications(false);
    navigate("/login");
  };

  return (
    <div className="app-layout">
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="logo-section">
          <div className="logo-icon">SUA</div>

          <div>
            <div className="logo">SHARDA UNIVERSITY AGRA</div>
          </div>

          <button
            className="mobile-close-button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <div className="sidebar-divider" />

        <nav className="sidebar-nav">
          <p className="menu-title">MAIN MENU</p>

          {menuItems
            .filter((item) => hasPermission(user?.role, item.permission))
            .map((item) => (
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

          <button className="logout-button" onClick={handleLogout}>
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

            <div className="global-search" ref={searchRef}>
              <span className="global-search-icon">⌕</span>

              <input
                type="text"
                placeholder="Search portal..."
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => {
                  if (searchQuery.trim()) {
                    setShowSearchResults(true);
                  }
                }}
                aria-label="Search portal"
              />

              {searchQuery && (
                <button
                  type="button"
                  className="global-search-clear"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchResults([]);
                    setShowSearchResults(false);
                  }}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}

              {showSearchResults && searchQuery.trim() && (
                <div className="global-search-results">
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <button
                        key={result.path}
                        type="button"
                        className="global-search-result"
                        onClick={() => {
                          navigate(result.path);
                          setSearchQuery("");
                          setSearchResults([]);
                          setShowSearchResults(false);
                        }}
                      >
                        <div className="global-search-result-icon">
                          {result.type.charAt(0)}
                        </div>

                        <div className="global-search-result-content">
                          <strong>{result.title}</strong>
                          <span>{result.description}</span>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="global-search-empty">
                      <strong>No results found</strong>
                      <span>Try searching for another module.</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div>
              <h2>SHARDA UNIVERSITY AGRA</h2>
            </div>
          </div>

          <div className="topbar-right">
            <div className="notification-wrapper">
              <button
                type="button"
                className="notification-button"
                onClick={() => setShowNotifications((current) => !current)}
                aria-label="Notifications"
              >
                🔔

                {unreadNotifications > 0 && (
                  <span className="notification-badge">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="notification-dropdown">
                  <div className="notification-header">
                    <div>
                      <h3>Notifications</h3>
                      <span>
                        {unreadNotifications} unread notification
                        {unreadNotifications !== 1 ? "s" : ""}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      disabled={unreadNotifications === 0}
                    >
                      Mark all read
                    </button>
                  </div>

                  <div className="notification-list">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => (
                        <button
                          type="button"
                          className={`notification-item ${
                            notification.unread ? "unread" : ""
                          }`}
                          key={notification.id}
                          onClick={() =>
                            handleNotificationClick(notification.id)
                          }
                        >
                          <div className="notification-icon">
                            {notification.type === "exam" && "📝"}
                            {notification.type === "notice" && "📢"}
                            {notification.type === "attendance" && "✓"}
                            {notification.type === "fee" && "₹"}
                            {notification.type === "timetable" && "📅"}
                          </div>

                          <div className="notification-content">
                            <strong>{notification.title}</strong>
                            <p>{notification.message}</p>
                            <span>{notification.time}</span>
                          </div>

                          {notification.unread && (
                            <span className="notification-dot" />
                          )}
                        </button>
                      ))
                    ) : (
                      <div className="notification-empty">
                        <span>🔕</span>
                        <strong>No notifications</strong>
                        <p>You're all caught up.</p>
                      </div>
                    )}
                  </div>

                  <div className="notification-footer">
                    <button
                      type="button"
                      onClick={() => {
                        setShowNotifications(false);
                        navigate("/notices");
                      }}
                    >
                      View all notices →
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="profile-wrapper">
              <button
                type="button"
                className="profile-button"
                onClick={() => setShowProfileMenu((current) => !current)}
              >
                <div className="profile-info">
                  <strong>{user?.name || "User"}</strong>
                  <span>{user?.role || "User"}</span>
                </div>

                <div className="profile-avatar">
                  {(user?.name || "U").charAt(0).toUpperCase()}
                </div>

                <span className="profile-arrow">
                  {showProfileMenu ? "▲" : "▼"}
                </span>
              </button>

              {showProfileMenu && (
                <div className="profile-dropdown">
                  <div className="profile-dropdown-header">
                    <div className="profile-dropdown-avatar">
                      {(user?.name || "U").charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <strong>{user?.name || "User"}</strong>
                      <span>{user?.email || "user@example.com"}</span>
                    </div>
                  </div>

                  <div className="profile-dropdown-divider" />

                  <button
                    type="button"
                    className="profile-menu-item"
                    onClick={() => {
                      setShowProfileMenu(false);
                      navigate("/settings");
                    }}
                  >
                    <span>👤</span>
                    <div>
                      <strong>My Profile</strong>
                      <small>View your account information</small>
                    </div>
                  </button>

                  <button
                    type="button"
                    className="profile-menu-item"
                    onClick={() => {
                      setShowProfileMenu(false);
                      navigate("/settings");
                    }}
                  >
                    <span>⚙️</span>
                    <div>
                      <strong>Settings</strong>
                      <small>Manage portal settings</small>
                    </div>
                  </button>

                  <div className="profile-dropdown-divider" />

                  <button
                    type="button"
                    className="profile-menu-item profile-logout"
                    onClick={handleLogout}
                  >
                    <span>🚪</span>
                    <div>
                      <strong>Logout</strong>
                      <small>Sign out of your account</small>
                    </div>
                  </button>
                </div>
              )}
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