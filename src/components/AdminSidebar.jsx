// src/components/AdminSidebar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminSidebar.css";

const AdminSidebar = () => {
  const navigate = useNavigate();

  const dashboardSections = [
    {
      title: "📊 Dashboard Home",
      path: "/dashboard",
    },
    {
      title: "👥 Manage Users",
      path: "/ManageUsers",
    },
    {
      title: "❓ Manage Questions",
      path: "/admin-questions",
    },
    {
      title: "📝 Manage Blogs",
      path: "/BlogSubmission",
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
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
  );
};

export default AdminSidebar;
