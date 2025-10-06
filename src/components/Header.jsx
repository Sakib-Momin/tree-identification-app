import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { auth } from "../firebase/firebaseConfig"; // Import Firebase auth
import { onAuthStateChanged } from "firebase/auth"; // Import auth listener
import "./Header.css"; // Import the CSS

const Header = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user); // Set user data on login or logout
    });

    return () => unsubscribe(); // Cleanup listener when component unmounts
  }, []);

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-logo">🌳 Greenleaf</h1>
        <nav className="nav">
          <Link to="/home" className="nav-link">Home</Link>
          <Link to="/identify" className="nav-link">Identify</Link>
          <Link to="/trending" className="nav-link">Trending</Link>
          <Link to="/blog" className="nav-link">Blog</Link>
          <Link to="/qa" className="nav-link">Q&A</Link>
          <Link to="/insect-finder" className="nav-link">Insect Finder</Link>
          <Link to="/farmers-guide" className="nav-link">Guide</Link>

          {/* Conditionally render Profile link if user is logged in */}
          {user && (
            <Link to="/profile" className="nav-link">Profile</Link>
          )}

          {/* Conditionally render Login/Signup or Logout */}
          {!user ? (
            <>
              <Link to="/login" className="nav-link">Login</Link>
            </>
          ) : (
            <button onClick={() => auth.signOut()} className="nav-link">Logout</button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
