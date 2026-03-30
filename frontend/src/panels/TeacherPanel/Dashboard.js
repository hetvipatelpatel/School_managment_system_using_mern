// src/pages/TeacherDashboard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './style2.css';
import BackButton2 from "./BackButton2";

const Dashboard = () => {
  const navigate = useNavigate();

  const sections = [
    { title: "View Profile", route: "/teacher/profile", icon: "👨‍🏫" },
    { title: "Mark Attendance", route: "/teacher/attendance", icon: "✅" },
    { title: "Upload Results", route: "/teacher/results", icon: "📊" },
    { title: "Upload Materials", route: "/teacher/materials", icon: "📂" },
    { title: "Send Homework", route: "/teacher/homework", icon: "📝" },
    { title: "View Timetable", route: "/teacher/schedule", icon: "🗓️" },
    { title: "View Announcements", route: "/teacher/announcements", icon: "📢" },
    { title: "Apply for Leave", route: "/teacher/leave", icon: "📄" },
    { title: "Leave Status", route: "/teacher/leave-status", icon: "📄" },
    { title: "Salary Details", route: "/teacher/salary", icon: "📄" },
    { title: "Log Out", route: "/", icon: "↩️" },

  ];

  return (
    <>
    <BackButton2></BackButton2>
    <div className="teacher-container">
      <h1 className="teacher-heading">📘 Teacher Dashboard</h1>
      <p className="teacher-subtitle">Welcome! Manage your classroom and content easily.</p>

      <div className="teacher-grid">
        {sections.map((section, idx) => (
          <div
            className="teacher-card"
            key={idx}
            onClick={() => navigate(section.route)}
          >
            <div className="teacher-icon">{section.icon}</div>
            <div className="teacher-title">{section.title}</div>
          </div>
        ))}
      </div>
    </div></>
  );
};

export default Dashboard;
