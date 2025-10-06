// src/pages/ManageUsers.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { sendPasswordResetEmail } from "firebase/auth";
import { db, auth } from "../firebase/firebaseConfig";
import AdminSidebar from "../components/AdminSidebar";
import "./ManageUsers.css";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const querySnapshot = await getDocs(collection(db, "users"));
      const userList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setUsers(userList);
    };

    fetchUsers();
  }, []);

  const handleDelete = async (userId) => {
    await deleteDoc(doc(db, "users", userId));
    setUsers(users.filter((user) => user.id !== userId));
  };

  const handleResetPassword = async (email) => {
    if (!email) {
      alert("Email not found for this user.");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent successfully.");
    } catch (error) {
      alert("Error sending password reset email: " + error.message);
    }
  };

  return (
    <div className="admin-wrapper">
      <AdminSidebar />
      <div className="manage-users-container">
        <h2 className="page-title">👥 Manage Users</h2>
        <div className="users-grid">
          {users.map((user, index) => (
            <div key={user.id} className="user-card">
              <h3>User {index + 1}</h3>
              <p><strong>Email:</strong> {user.email || "N/A"}</p>
              <div className="button-group">
                <button className="reset-btn" onClick={() => handleResetPassword(user.email)}>
                  🔒 Reset Password
                </button>
                <button className="delete-btn" onClick={() => handleDelete(user.id)}>
                  🗑️ Delete User
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;
