// src/pages/BlogDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import "./BlogDetails.css"; // 👈 Create a new CSS file for blog details styling

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchBlogPost = async () => {
    try {
      const blogRef = doc(db, "blogs", id);
      const blogSnap = await getDoc(blogRef);

      if (blogSnap.exists()) {
        setBlog(blogSnap.data());
      } else {
        console.error("Blog post not found!");
      }
    } catch (error) {
      console.error("Error fetching blog post:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogPost();
  }, [id]);

  if (loading) {
    return <div className="blog-details-container">Loading blog...</div>;
  }

  if (!blog) {
    return <div className="blog-details-container error">Blog post not found!</div>;
  }

  const formattedDate = blog.timestamp?.seconds
    ? new Date(blog.timestamp.seconds * 1000).toLocaleDateString()
    : "Unknown Date";

  return (
    <div className="blog-details-container">
      <div className="blog-details-card">
        <img src={blog.imageUrl} alt={blog.title} className="blog-details-image" />
        <h2 className="blog-details-title">{blog.title}</h2>
        <p className="blog-details-date">🗓️ {formattedDate}</p>
        <p className="blog-details-content">{blog.description}</p>
      </div>
    </div>
  );
};

export default BlogDetails;
