// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/firebaseConfig";

const ProtectedRoute = ({ children }) => {
  const [user, loading] = useAuthState(auth);

  // Check if user is loading, if so show nothing (e.g., loading spinner)
  if (loading) {
    return <div>Loading...</div>;
  }

  // If there's no user or user is not admin, redirect to login
  if (!user || user.email !== "admin@gmail.com") {
    return <Navigate to="/login" />;
  }

  // If user is admin, allow access to the dashboard
  return children;
};

export default ProtectedRoute;
