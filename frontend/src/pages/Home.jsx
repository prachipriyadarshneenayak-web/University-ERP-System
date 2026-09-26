import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <nav className="home-navbar">
        <div className="home-brand">
          <div className="home-logo">SU</div>

          <div>
            <h2>Sharda University Agra</h2>
            <span>University Management System</span>
          </div>
        </div>

        <button
          className="home-login-button"
          onClick={() => navigate("/login")}
        >
          Login
        </button>
      </nav>

      <main className="home-hero">
        <div className="home-hero-content">
          <span className="home-badge">
            UNIVERSITY MANAGEMENT PORTAL
          </span>

          <h1>
            Sharda University
            <br />
            <span>Agra</span>
          </h1>

          <p>
            A centralized digital platform for managing students,
            faculty, academics, attendance, examinations, fees and
            university operations.
          </p>

          <div className="home-actions">
            <button
              className="home-primary-button"
              onClick={() => navigate("/login")}
            >
              Login to Portal →
            </button>

            <button
              className="home-secondary-button"
              onClick={() => navigate("/login")}
            >
              Explore Portal
            </button>
          </div>
        </div>

        <div className="home-visual">
          <div className="home-card">
            <div className="home-card-header">
              <div className="home-card-icon">SU</div>

              <div>
                <strong>Sharda University</strong>
                <span>Agra Campus</span>
              </div>
            </div>

            <div className="home-stat-grid">
              <div>
                <strong>1,250+</strong>
                <span>Students</span>
              </div>

              <div>
                <strong>85+</strong>
                <span>Faculty</span>
              </div>

              <div>
                <strong>12</strong>
                <span>Departments</span>
              </div>

              <div>
                <strong>48+</strong>
                <span>Courses</span>
              </div>
            </div>

            <div className="home-card-footer">
              <span>● System Status</span>
              <strong>Operational</strong>
            </div>
          </div>
        </div>
      </main>

      <section className="home-features">
        <div className="home-feature">
          <div>👨‍🎓</div>
          <h3>Student Management</h3>
          <p>Manage student records and academic information.</p>
        </div>

        <div className="home-feature">
          <div>📚</div>
          <h3>Academic Management</h3>
          <p>Manage departments, subjects, exams and results.</p>
        </div>

        <div className="home-feature">
          <div>📊</div>
          <h3>Smart Administration</h3>
          <p>Centralized tools for efficient university operations.</p>
        </div>
      </section>

      <footer className="home-footer">
        © 2026 Sharda University Agra • University Management Portal
      </footer>
    </div>
  );
}

export default Home;