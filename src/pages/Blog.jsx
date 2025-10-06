// src/pages/Blog.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Blog.css"; // Reuse existing styling for consistency

const Blog = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const querySnapshot = await getDocs(collection(db, "blogs"));
      const blogData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBlogs(blogData);
    };

    fetchBlogs();
  }, []);

  return (
    <div className="blog-container">
      <section className="blog-preview" style={{ paddingTop: "4rem" }}>
        <h2>🌿 All Blog Posts</h2>
        <div className="blog-list">
          {blogs.length === 0 ? (
            <p>No blog posts found.</p>
          ) : (
            blogs.map((blog) => (
              <motion.div
                key={blog.id}
                className="blog-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <img src={blog.imageUrl} alt={blog.title} />
                <h3>{blog.title}</h3>
                <p>{blog.description?.slice(0, 100)}...</p>
                <Link to={`/blog/${blog.id}`} className="read-more">
                  Read More
                </Link>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
