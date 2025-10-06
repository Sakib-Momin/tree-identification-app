// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { motion } from "framer-motion";
import "./Home.css";

const slides = [
  {
    image:
      "https://i.pinimg.com/originals/ad/e9/48/ade94889319475e835f26231f1e490dd.png",
    text: "Explore Nature's Wisdom",
  },
  {
    image: "https://images.unsplash.com/photo-1508780709619-79562169bc64",
    text: "Identify Trees With AI",
  },
  {
    image: "https://i.pinimg.com/736x/65/cc/f8/65ccf86e994f922a5462d879f8b7560d.jpg",
    text: "Read Our Expert Blogs",
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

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
    <div className="home-container">
      {/* ✅ Removed duplicate <Header /> */}

      {/* Slider Section */}
      <div className="slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="overlay">
              <motion.h2
                className="slide-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {slide.text}
              </motion.h2>
              <div className="buttons">
                <Link to="/blog" className="btn blog-btn">
                  Read Blogs
                </Link>
                <Link to="/identify" className="btn id-btn">
                  Identify Tree
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Blogs Preview */}
      <section className="blog-preview">
        <h2>🌱 Recent Blogs</h2>
        <div className="blog-list">
          {blogs.slice(0, 3).map((blog) => (
            <motion.div
              key={blog.id}
              className="blog-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <img src={blog.imageUrl} alt={blog.title} />
              <h3>{blog.title}</h3>
              <p>{blog.description.slice(0, 120)}...</p>
              <Link to="/blog" className="read-more">
                Read More
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
