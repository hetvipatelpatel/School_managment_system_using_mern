// src/pages/StudentDashboard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './style1.css';
import BackButton1 from "./BackButton1";

const Dashboard = () => {
  const navigate = useNavigate();

  const sections = [
    { title: "View Profile", route: "/student/profile", icon: "🙍‍♂️" },
    { title: "View Timetable", route: "/student/timetable", icon: "📅" },
    { title: "View Attendance", route: "/student/attendance", icon: "🕒" },
    { title: "View Materials", route: "/student/materials", icon: "📁" },
    { title: "View Homework", route: "/student/homework", icon: "📝" },
    { title: "View Result", route: "/student/result", icon: "📝" },

    { title: "Announcements", route: "/student/announcements", icon: "📢" },
    { title: "Log Out", route: "/", icon: "↩️" },

  ];

  return (
    <>
    <BackButton1></BackButton1>
    <div className="student-container">
      <h1 className="student-heading">🎓 Student Dashboard</h1>
      <p className="student-subtitle">Welcome! Access all your academic services here.</p>

      <div className="student-grid">
        {sections.map((section, idx) => (
          <div
            className="student-card"
            key={idx}
            onClick={() => navigate(section.route)}
          >
            <div className="student-icon">{section.icon}</div>
            <div className="student-title">{section.title}</div>
          </div>
        ))}
      </div>
    </div></>
  );
};

export default Dashboard;
