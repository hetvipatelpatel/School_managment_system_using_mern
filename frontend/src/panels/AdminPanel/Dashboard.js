import React from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css';
import BackButton from "./BackButton";

const Dashboard = () => {
  const navigate = useNavigate();

  const sections = [
    { title: "Add Student", route: "/admin/add-student", icon: "👩‍🎓" },
    { title: "View Students", route: "/admin/view-students", icon: "📋" },
    { title: "Add Teacher", route: "/admin/add-teacher", icon: "👨‍🏫" },
    { title: "View Teachers", route: "/admin/view-teachers", icon: "🧾" },
    { title: "Set Timetable", route: "/admin/timetable", icon: "🗓️" },
    { title: "View Timetable", route: "/admin/view-timetable", icon: "📆" },
    { title: "Pay Fees", route: "/admin/fees", icon: "🧾" },

    { title: "Send Announcements", route: "/admin/announcements", icon: "📢" },
    { title: "Leave Requests", route: "/admin/leave", icon: "📄" },
    { title: "Log Out", route: "/", icon: "↩️" },

  ];

  return (
    <>
    <BackButton></BackButton>
    <div className="admin-container">
      <h1 className="admin-heading">🛠️ Admin Dashboard</h1>
      <p className="admin-subtitle">Quick access to administrative tasks</p>

      <div className="admin-grid">
        {sections.map((section, idx) => (
          <div
            className="admin-card"
            key={idx}
            onClick={() => navigate(section.route)}
          >
            <div className="admin-icon">{section.icon}</div>
            <div className="admin-title">{section.title}</div>
          </div>
        ))}
      </div>
    </div></>
  );
};

export default Dashboard;
