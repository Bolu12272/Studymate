import { useState } from "react";
import "../styles/Dashboard.css";
import { Link } from "react-router-dom";
import { useSubjects } from "../context/SubjectContext";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { subjects } = useSubjects();

  const totalTopics = subjects.reduce(
    (total, subject) => total + subject.topics.length,
    0,
  );

  const completedTopics = subjects.reduce(
    (total, subject) =>
      total + subject.topics.filter((topic) => topic.completed).length,
    0,
  );

  const studyProgress =
    totalTopics === 0 ? 0 : Math.round((completedTopics / totalTopics) * 100);

  return (
    <div className="dashboard-layout">
      <aside
        className={`dashboard-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}
      >
        <button
          className="close-menu"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation menu"
        >
          &times;
        </button>

        <h2 className="dashboard-logo logo-link">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2L0 9l12 7l10-5.833V17.5h2V9zM3.999 13.49V18a9.99 9.99 0 0 0 8 4A9.99 9.99 0 0 0 20 18v-4.509l-8 4.667z" />
          </svg>
          StudyMate
        </h2>

        <nav className="dashboard-nav">
          <Link
            to="/dashboard"
            className="active logo-link"
            onClick={() => setSidebarOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M 12 2.0996094 L 1 12 L 4 12 L 4 21 L 11 21 L 11 15 L 13 15 L 13 21 L 20 21 L 20 12 L 23 12 L 12 2.0996094 z M 12 4.7910156 L 18 10.191406 L 18 11 L 18 19 L 15 19 L 15 13 L 9 13 L 9 19 L 6 19 L 6 10.191406 L 12 4.7910156 z" />
            </svg>
            <span>Dashboard</span>
          </Link>

          <Link
            to="/subjects"
            className="logo-link"
            onClick={() => setSidebarOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <g>
                <path d="M9 2a4.5 4.5 0 0 0-4.5 4.5v9.4c0 .98.626 1.813 1.5 2.122V6.5a3 3 0 0 1 3-3h5.002A2.25 2.25 0 0 0 11.88 2z" />
                <path d="M7 6.75A2.25 2.25 0 0 1 9.25 4.5H15V2.75a.75.75 0 0 1 1.5 0v18.5a.75.75 0 0 1-1.5 0V20H9.25A2.25 2.25 0 0 1 7 17.75zm8 11.75V6H9.25a.75.75 0 0 0-.75.75v11c0 .414.336.75.75.75z" />
              </g>
            </svg>
            <span>My Subjects</span>
          </Link>

          <a
            href="#"
            className="logo-link"
            onClick={() => setSidebarOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 4h-2V3a1 1 0 0 0-2 0v1H9V3a1 1 0 0 0-2 0v1H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3m1 15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7h16Zm0-9H4V7a1 1 0 0 1 1-1h2v1a1 1 0 0 0 2 0V6h6v1a1 1 0 0 0 2 0V6h2a1 1 0 0 1 1 1Z" />
            </svg>
            Study Planner
          </a>

          <a
            href="#"
            className="logo-link"
            onClick={() => setSidebarOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 2048 2048"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M1024 96q33 0 62 12t51 35t34 51t13 62q0 33-12 62t-35 51t-51 34t-62 13q-33 0-62-12t-51-35t-34-51t-13-62q0-33 12-62t35-51t51-34t62-13M337 481q0-30 11-56t30-45t46-31t57-12t56 11t45 31t31 46t12 56t-11 56t-31 46t-46 31t-56 11t-56-11t-46-30t-31-46t-11-57m-81 415q27 0 50 10t40 27t28 41t10 50q0 27-10 50t-27 40t-41 28t-50 10q-27 0-50-10t-40-27t-28-41t-10-50q0-27 10-50t27-40t41-28t50-10m113 671q0-23 9-43t24-36t35-24t44-9q23 0 43 9t36 24t24 35t9 44q0 23-9 43t-24 36t-35 24t-44 9q-23 0-43-9t-36-24t-24-35t-9-44m655 129q40 0 68 28t28 68t-28 68t-68 28t-68-28t-28-68t28-68t68-28m463-129q0-34 23-57t57-23t57 23t23 57t-23 57t-57 23t-57-23t-23-57m305-607q26 0 45 19t19 45t-19 45t-45 19t-45-19t-19-45t19-45t45-19m-225-655q36 0 68 14t56 38t38 56t14 68t-14 68t-38 56t-56 38t-68 14t-68-14t-56-38t-38-56t-14-68t14-68t38-56t56-38t68-14" />
            </svg>
            Progress
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#" className="logo-link">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            >
              <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37c1 .608 2.296.07 2.572-1.065"></path>
              <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0"></path>
            </svg>
            Settings
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <button
          className="menu-button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>

        <header className="dashboard-header">
          <div>
            <h1>Welcome back!</h1>
            <p>Here's an overview of your learning journey.</p>
          </div>
        </header>

        {/* Dashboard Cards */}
        <section className="dashboard-overview">
          <div className="overview-card">
            <h3>My Subjects</h3>
            <p className="overview-number">{subjects.length}</p>
            <span>Subjects added</span>
          </div>

          <div className="overview-card">
            <h3>Study Sessions</h3>
            <p className="overview-number">{totalTopics}</p>
            <span>Sessions planned</span>
          </div>

          <div className="overview-card">
            <h3>Study Progress</h3>
            <p className="overview-number">{studyProgress}%</p>
            <span>Overall completion</span>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="quick-actions">
          <h3>Quick Actions</h3>

          <div className="quick-actions-buttons">
            <Link to="/subjects" className="quick-action-button">
              + Add a Subject
            </Link>

            <Link to="/dashboard" className="quick-action-button">
              + Create Study Session
            </Link>
          </div>
        </section>

        {/* Dashboard Content */}
        <section className="dashboard-content">
          <div className="content-card">
            <h3>Upcoming Study Sessions</h3>

            <div className="empty-state">
              <div className="empty-icon">📅</div>
              <p>No upcoming study sessions</p>
              <span>
                Create a study session to keep track of your learning.
              </span>
            </div>
          </div>

          <div className="content-card">
            <h3>Study Progress</h3>

            <div className="progress-info">
              <span>Overall Progress</span>
              <span>{studyProgress}%</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: "${studyProgress}%" }}
              ></div>
            </div>

            <p className="empty-message">
              Your study progress will appear here.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
