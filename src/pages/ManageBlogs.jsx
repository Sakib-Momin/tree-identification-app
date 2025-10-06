import React, { useEffect, useState } from 'react';
import { db } from '../firebase/firebaseConfig';
import {
  collection,
  getDocs,
  doc,
  updateDoc,
} from 'firebase/firestore';
import AdminSidebar from '../components/AdminSidebar';
import './ManageBlogs.css';
import axios from 'axios';

const ManageBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [editId, setEditId] = useState(null);
  const [expandedBlogId, setExpandedBlogId] = useState(null); // NEW
  const [editData, setEditData] = useState({
    title: '',
    description: '',
    image: null,
  });

  useEffect(() => {
    const fetchBlogs = async () => {
      const snapshot = await getDocs(collection(db, 'blogs'));
      const blogList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBlogs(blogList);
    };

    fetchBlogs();
  }, []);

  const handleEdit = (blog) => {
    setEditId(blog.id);
    setEditData({
      title: blog.title,
      description: blog.description,
      image: null,
    });
  };

  const handleUpdate = async (id) => {
    let imageUrl = blogs.find((b) => b.id === id).imageUrl;

    if (editData.image) {
      const formData = new FormData();
      formData.append('file', editData.image);
      formData.append('upload_preset', 'Project_blog');
      const res = await axios.post(
        'https://api.cloudinary.com/v1_1/dc1elz0to/image/upload',
        formData
      );
      imageUrl = res.data.secure_url;
    }

    const blogRef = doc(db, 'blogs', id);
    await updateDoc(blogRef, {
      title: editData.title,
      description: editData.description,
      imageUrl: imageUrl,
    });

    setEditId(null);
    window.location.reload(); // Quick refresh to see changes
  };

  return (
    <div className="admin-dashboard-wrapper">
      <AdminSidebar />
      <div className="dashboard-content manage-blogs">
        <h1 className="dashboard-heading">📚 Manage Blogs</h1>
        {blogs.map((blog) => (
          <div key={blog.id} className="blog-card">
            {editId === blog.id ? (
              <>
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) =>
                    setEditData({ ...editData, title: e.target.value })
                  }
                />
                <textarea
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({ ...editData, description: e.target.value })
                  }
                />
                <input
                  type="file"
                  onChange={(e) =>
                    setEditData({ ...editData, image: e.target.files[0] })
                  }
                />
                <button onClick={() => handleUpdate(blog.id)}>Save</button>
              </>
            ) : (
              <>
                <h3>{blog.title}</h3>
                <p className={expandedBlogId === blog.id ? 'expanded-text' : 'collapsed-text'}>
                  {blog.description}
                </p>
                <img src={blog.imageUrl} alt={blog.title} />
                <div className="blog-buttons">
                  <button onClick={() => handleEdit(blog)}>Edit</button>
                  <button
                    onClick={() =>
                      setExpandedBlogId(
                        expandedBlogId === blog.id ? null : blog.id
                      )
                    }
                  >
                    {expandedBlogId === blog.id ? 'See Less' : 'See More'}
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageBlogs;
