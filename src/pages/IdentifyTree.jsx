// src/pages/IdentifyTree.jsx
import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import './IdentifyTree.css'; // Ensure the necessary styles are imported

const IdentifyTree = () => {
  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setImageFile(file);
      setResult("");
    }
  };

  const handleIdentify = async () => {
    if (!imageFile) return alert("Please upload an image first.");
    setLoading(true);

    const apiKey = "dmzCU3dJr15ovsNz4hng25S0PQlTdgBPry5kcGfI2iEVZIwpnH";
    const formData = new FormData();
    formData.append("images", imageFile);
    formData.append("organs", "leaf");

    try {
      const response = await axios.post("https://api.plant.id/v2/identify", formData, {
        headers: { "Api-Key": apiKey },
      });

      if (response.data.suggestions?.length > 0) {
        const plant = response.data.suggestions[0];
        setResult(`🌳 ${plant.plant_name}`);
      } else {
        setResult("❌ No plant identified. Try again.");
      }
    } catch (err) {
      console.error("Error identifying tree:", err);
      setResult("❌ Failed to identify tree. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="identify-page">
      <motion.div
        className="identify-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2>🌿 Identify a Tree</h2>

        <div className="upload-section">
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {image && (
            <div className="image-preview-container">
              <img src={image} alt="Uploaded Tree" className="image-preview" />
            </div>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleIdentify}
          disabled={loading}
        >
          {loading ? "Identifying..." : "Identify Tree"}
        </motion.button>

        {result && (
          <p className="result-text">{result}</p>
        )}
      </motion.div>

      
    </div>
    
  );
};

export default IdentifyTree;
