import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { auth } from "./firebase/firebaseConfig"; // Import Firebase auth
import { onAuthStateChanged } from "firebase/auth"; // Import auth listener
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import AdminDashboard from "./pages/AdminDashboard";
import Home from "./pages/Home";
import IdentifyTree from "./pages/IdentifyTree"; 
import TrendingTrees from "./pages/TrendingTrees";
import Blog from "./pages/Blog";
import QA from "./pages/QA";
import InsectFinder from "./pages/InsectFinder";
import FarmersGuide from "./pages/FarmersGuide";
import BlogSubmission from "./pages/BlogSubmission";
import BlogDetails from "./pages/BlogDetails";
import ManageUsers from "./pages/ManageUsers";
import Header from "./components/Header";
import ManageQuestions from "./pages/ManageQuestions";
import ManageBlogs from './pages/ManageBlogs';
import Profile from "./pages/Profile";


const Layout = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/dashboard") ||
                       location.pathname.startsWith("/ManageUsers") ||
                       location.pathname.startsWith("/admin-questions") ||
                       location.pathname.startsWith("/BlogSubmission") ||
                       location.pathname.startsWith("/admin/manage-blogs"); // ✅ Add this line

  return (
    <>
      {!isAdminRoute && <Header />}
      {children}
    </>
  );
};


const App = () => {
  const [user, setUser] = useState(null); // State to store user info

  useEffect(() => {
    // Firebase Auth listener to track user login state
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user); // Set user data on login or logout
    });

    return () => unsubscribe(); // Cleanup listener when component unmounts
  }, []);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/ManageUsers" element={<ManageUsers />} />
          <Route path="/admin/manage-blogs" element={<ManageBlogs />} />
          <Route path="/BlogSubmission" element={<BlogSubmission />} />
          <Route path="/home" element={<Home />} />
          <Route path="/identify" element={<IdentifyTree />} />
          <Route path="/trending" element={<TrendingTrees />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/qa" element={<QA />} />
          <Route path="/insect-finder" element={<InsectFinder />} />
          <Route path="/admin-questions" element={<ManageQuestions />} />
          <Route path="/farmers-guide" element={<FarmersGuide />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
