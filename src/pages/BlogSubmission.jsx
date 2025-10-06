import React, { useState } from 'react';
import axios from 'axios';
import { db } from '../firebase/firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import AdminSidebar from '../components/AdminSidebar';
import './AdminDashboard.css';
import './BlogSubmission.css';

const BlogSubmission = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      setMessage('Please select an image to upload.');
      return;
    }

    try {
      setUploading(true);
      setMessage('');

      const formData = new FormData();
      formData.append('file', image);
      formData.append('upload_preset', 'Project_blog');

      const cloudinaryRes = await axios.post(
        'https://api.cloudinary.com/v1_1/dc1elz0to/image/upload',
        formData
      );

      const imageUrl = cloudinaryRes.data.secure_url;

      await addDoc(collection(db, 'blogs'), {
        title,
        description,
        imageUrl,
        timestamp: serverTimestamp(),
      });

      setMessage('✅ Blog post submitted successfully!');
      setTitle('');
      setDescription('');
      setImage(null);
    } catch (error) {
      console.error('Error uploading blog:', error);
      setMessage('❌ Error submitting blog post.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="admin-dashboard-wrapper">
      <AdminSidebar />
      <div className="dashboard-content blog-page">
        <h1 className="dashboard-heading">📝 Submit a Blog Post</h1>
        <form className="blog-form-admin" onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            placeholder="Enter blog title"
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Description</label>
          <textarea
            value={description}
            placeholder="Enter blog description"
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <label>Upload Image</label>
          <input type="file" onChange={(e) => setImage(e.target.files[0])} required />
          {image && (
            <img
              className="image-preview"
              src={URL.createObjectURL(image)}
              alt="Preview"
            />
          )}

          <button className="submit-btn" type="submit" disabled={uploading}>
            {uploading ? 'Uploading...' : 'Submit Blog'}
          </button>

          {message && <p className="success-popup">{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default BlogSubmission;
