// src/pages/AdminDashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const dashboardSections = [
    {
      title: "👥 Manage Users",
      description: "View, delete, or reset passwords for users",
      path: "/ManageUsers",
    },
    {
      title: "❓ Manage Questions",
      description: "View and answer user-submitted questions",
      path: "/admin-questions",
    },
    {
      title: "📝 Manage Blogs",
      description: "View and manage blog posts",
      path: "/admin/manage-blogs", // ✅ updated route
    },
    {
      title: "➕ Submit New Blog",
      description: "Add a new blog post to the collection",
      path: "/BlogSubmission", // Optional separate route
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="admin-dashboard-wrapper">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="sidebar-title">🌿 Admin Panel</h2>
        <ul className="sidebar-menu">
          {dashboardSections.map((section, idx) => (
            <li key={idx} onClick={() => navigate(section.path)}>
              {section.title}
            </li>
          ))}
          <li onClick={handleLogout} className="logout-btn">
            🚪 Logout
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <h1 className="dashboard-heading">Welcome, Admin 🌱</h1>
        <div className="dashboard-grid">
          {dashboardSections.map((section, index) => (
            <div
              key={index}
              className="dashboard-card"
              onClick={() => navigate(section.path)}
            >
              <h2>{section.title}</h2>
              <p>{section.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
