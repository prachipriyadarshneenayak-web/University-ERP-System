import { useState } from "react";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/ConfirmDialog";

function Settings() {
  const { showToast } = useToast();
  const [activeModal, setActiveModal] = useState(null);
  const [showResetDialog, setShowResetDialog] = useState(false);
  
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@university.edu",
    phone: "+91 9876543210",
    designation: "System Administrator",
  });

  const [systemSettings, setSystemSettings] = useState({
    academicYear: "2026-2027",
    semester: "Odd Semester",
    timezone: "Asia/Kolkata",
    dateFormat: "DD/MM/YYYY",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    notices: true,
    attendance: true,
    fees: false,
    examinations: true,
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const handleProfileSave = (e) => {
    e.preventDefault();

    showToast("Profile settings saved successfully!", "success");
    setActiveModal(null);
  };

  const handleSystemSave = (e) => {
    e.preventDefault();

    showToast("System settings updated successfully!", "success");
    setActiveModal(null);
  };

  const handleNotificationSave = (e) => {
    e.preventDefault();

    showToast("Notification preferences saved successfully!", "success");
    setActiveModal(null);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (
      passwords.newPassword !==
      passwords.confirm
    ) {
      alert(
        "New password and confirm password do not match."
      );
      return;
    }

    if (passwords.newPassword.length < 6) {
      alert(
        "New password must contain at least 6 characters."
      );
      return;
    }

    showToast("Password changed successfully!", "success");

    setPasswords({
      current: "",
      newPassword: "",
      confirm: "",
    });

    setActiveModal(null);
  };

  const resetAllSettings = () => {
    setShowResetDialog(true);
  };

  const handleResetConfirmed = () => {
    setProfile({
      name: "Admin User",
      email: "admin@university.edu",
      phone: "+91 9876543210",
      designation: "System Administrator",
    });

    setSystemSettings({
      academicYear: "2026-2027",
      semester: "Odd Semester",
      timezone: "Asia/Kolkata",
      dateFormat: "DD/MM/YYYY",
    });

    setNotifications({
      email: true,
      notices: true,
      attendance: true,
      fees: false,
      examinations: true,
    });

    setShowResetDialog(false);

    showToast("Settings reset successfully!", "success");
  };

  return (
    <div className="page-container">

      {/* Header */}
      <div className="page-header">

        <div>
          <h1>Settings</h1>

          <p>
            Manage your university ERP preferences
            and system settings.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={resetAllSettings}
        >
          Reset Settings
        </button>

      </div>

      {/* Settings Cards */}
      <div className="settings-grid">

        {/* Profile */}
        <div className="settings-card">

          <div className="settings-card-icon">
            👤
          </div>

          <h3>Profile Settings</h3>

          <p>
            Update administrator profile information
            such as name, email, phone and designation.
          </p>

          <button
            className="secondary-button"
            onClick={() =>
              setActiveModal("profile")
            }
          >
            Manage Profile
          </button>

        </div>

        {/* System */}
        <div className="settings-card">

          <div className="settings-card-icon">
            ⚙️
          </div>

          <h3>System Settings</h3>

          <p>
            Configure academic year, semester,
            timezone and date preferences.
          </p>

          <button
            className="secondary-button"
            onClick={() =>
              setActiveModal("system")
            }
          >
            Configure
          </button>

        </div>

        {/* Security */}
        <div className="settings-card">

          <div className="settings-card-icon">
            🔐
          </div>

          <h3>Security</h3>

          <p>
            Manage your account password and
            security preferences.
          </p>

          <button
            className="secondary-button"
            onClick={() =>
              setActiveModal("security")
            }
          >
            Security Settings
          </button>

        </div>

        {/* Notifications */}
        <div className="settings-card">

          <div className="settings-card-icon">
            🔔
          </div>

          <h3>Notifications</h3>

          <p>
            Control email and system notification
            preferences.
          </p>

          <button
            className="secondary-button"
            onClick={() =>
              setActiveModal("notifications")
            }
          >
            Manage Notifications
          </button>

        </div>

      </div>

      {/* Profile Modal */}
      {activeModal === "profile" && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Profile Settings</h2>

                <p>
                  Update administrator information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setActiveModal(null)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={handleProfileSave}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Full Name *</label>

                  <input
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        name: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Email Address *</label>

                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        email: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        phone: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-field">
                  <label>Designation</label>

                  <input
                    value={profile.designation}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        designation:
                          e.target.value,
                      })
                    }
                  />
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setActiveModal(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Save Changes
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* System Settings Modal */}
      {activeModal === "system" && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>System Settings</h2>

                <p>
                  Configure general ERP preferences
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setActiveModal(null)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={handleSystemSave}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Academic Year</label>

                  <select
                    value={
                      systemSettings.academicYear
                    }
                    onChange={(e) =>
                      setSystemSettings({
                        ...systemSettings,
                        academicYear:
                          e.target.value,
                      })
                    }
                  >
                    <option value="2025-2026">
                      2025-2026
                    </option>

                    <option value="2026-2027">
                      2026-2027
                    </option>

                    <option value="2027-2028">
                      2027-2028
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Current Semester</label>

                  <select
                    value={
                      systemSettings.semester
                    }
                    onChange={(e) =>
                      setSystemSettings({
                        ...systemSettings,
                        semester:
                          e.target.value,
                      })
                    }
                  >
                    <option>
                      Odd Semester
                    </option>

                    <option>
                      Even Semester
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Timezone</label>

                  <select
                    value={
                      systemSettings.timezone
                    }
                    onChange={(e) =>
                      setSystemSettings({
                        ...systemSettings,
                        timezone:
                          e.target.value,
                      })
                    }
                  >
                    <option value="Asia/Kolkata">
                      India Standard Time
                    </option>

                    <option value="Asia/Dubai">
                      Gulf Standard Time
                    </option>

                    <option value="UTC">
                      Coordinated Universal Time
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Date Format</label>

                  <select
                    value={
                      systemSettings.dateFormat
                    }
                    onChange={(e) =>
                      setSystemSettings({
                        ...systemSettings,
                        dateFormat:
                          e.target.value,
                      })
                    }
                  >
                    <option value="DD/MM/YYYY">
                      DD/MM/YYYY
                    </option>

                    <option value="MM/DD/YYYY">
                      MM/DD/YYYY
                    </option>

                    <option value="YYYY-MM-DD">
                      YYYY-MM-DD
                    </option>
                  </select>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setActiveModal(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Save Settings
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* Security Modal */}
      {activeModal === "security" && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Security Settings</h2>

                <p>
                  Update your account password
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setActiveModal(null)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={handlePasswordChange}>

              <div className="form-grid">

                <div className="form-field">
                  <label>
                    Current Password *
                  </label>

                  <input
                    type="password"
                    value={passwords.current}
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        current:
                          e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>
                    New Password *
                  </label>

                  <input
                    type="password"
                    minLength="6"
                    value={
                      passwords.newPassword
                    }
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        newPassword:
                          e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>
                    Confirm New Password *
                  </label>

                  <input
                    type="password"
                    minLength="6"
                    value={
                      passwords.confirm
                    }
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        confirm:
                          e.target.value,
                      })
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
                    setActiveModal(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Change Password
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* Notifications Modal */}
      {activeModal === "notifications" && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Notification Preferences</h2>

                <p>
                  Choose which notifications you
                  want to receive
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setActiveModal(null)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={
                handleNotificationSave
              }
            >

              <div className="notification-settings">

                <label className="notification-option">

                  <div>
                    <strong>
                      Email Notifications
                    </strong>

                    <span>
                      Receive important system
                      updates by email.
                    </span>
                  </div>

                  <input
                    type="checkbox"
                    checked={
                      notifications.email
                    }
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        email:
                          e.target.checked,
                      })
                    }
                  />

                </label>

                <label className="notification-option">

                  <div>
                    <strong>
                      University Notices
                    </strong>

                    <span>
                      Get notified when new notices
                      are published.
                    </span>
                  </div>

                  <input
                    type="checkbox"
                    checked={
                      notifications.notices
                    }
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        notices:
                          e.target.checked,
                      })
                    }
                  />

                </label>

                <label className="notification-option">

                  <div>
                    <strong>
                      Attendance Alerts
                    </strong>

                    <span>
                      Receive attendance related
                      notifications.
                    </span>
                  </div>

                  <input
                    type="checkbox"
                    checked={
                      notifications.attendance
                    }
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        attendance:
                          e.target.checked,
                      })
                    }
                  />

                </label>

                <label className="notification-option">

                  <div>
                    <strong>
                      Fee Notifications
                    </strong>

                    <span>
                      Receive payment and fee
                      reminders.
                    </span>
                  </div>

                  <input
                    type="checkbox"
                    checked={
                      notifications.fees
                    }
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        fees:
                          e.target.checked,
                      })
                    }
                  />

                </label>

                <label className="notification-option">

                  <div>
                    <strong>
                      Examination Updates
                    </strong>

                    <span>
                      Receive exam schedule and
                      result notifications.
                    </span>
                  </div>

                  <input
                    type="checkbox"
                    checked={
                      notifications.examinations
                    }
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        examinations:
                          e.target.checked,
                      })
                    }
                  />

                </label>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setActiveModal(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Save Preferences
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    {showResetDialog && (
      <ConfirmDialog
        title="Reset Settings"
        message="Are you sure you want to reset all settings to their default values?"
        confirmText="Reset Settings"
        cancelText="Cancel"
        onConfirm={handleResetConfirmed}
        onCancel={() => setShowResetDialog(false)}
        danger={true}
      />
    )}

    </div>
  );
}

export default Settings;