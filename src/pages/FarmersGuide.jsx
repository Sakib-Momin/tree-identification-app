import React, { useState } from "react";
import { motion } from "framer-motion";
import './FarmersGuide.css';

const FarmersGuide = () => {
  const [climate, setClimate] = useState("");
  const [soil, setSoil] = useState("");
  const [suggestedPlants, setSuggestedPlants] = useState("");

  const handleGetSuggestions = () => {
    // Mock data: Replace with actual API or logic later
    if (climate === "tropical" && soil === "loamy") {
      setSuggestedPlants("🌱 Recommended Plants: Banana, Mango, Papaya");
    } else if (climate === "temperate" && soil === "sandy") {
      setSuggestedPlants("🌱 Recommended Plants: Apple, Cherry, Grapes");
    } else if (climate === "arid" && soil === "clay") {
      setSuggestedPlants("🌱 Recommended Plants: Cactus, Aloe Vera");
    } else {
      setSuggestedPlants("🌱 No suggestions available for this combination.");
    }
  };

  return (
    <div className="guide-page">
      <motion.div
        className="guide-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="guide-title">🌱 Farmer's Guide</h2>

        <div className="form-group">
          <label htmlFor="climate" className="form-label">Select Climate</label>
          <select
            id="climate"
            value={climate}
            onChange={(e) => setClimate(e.target.value)}
            className="form-select"
          >
            <option value="">Select Climate</option>
            <option value="tropical">Tropical</option>
            <option value="temperate">Temperate</option>
            <option value="arid">Arid</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="soil" className="form-label">Select Soil Type</label>
          <select
            id="soil"
            value={soil}
            onChange={(e) => setSoil(e.target.value)}
            className="form-select"
          >
            <option value="">Select Soil</option>
            <option value="loamy">Loamy</option>
            <option value="sandy">Sandy</option>
            <option value="clay">Clay</option>
          </select>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="submit-button"
          onClick={handleGetSuggestions}
        >
          Get Suggestions
        </motion.button>

        {suggestedPlants && (
          <p className="suggested-plants">{suggestedPlants}</p>
        )}
      </motion.div>

      <div className="guide-info">
        <h3 className="guide-info-title">🌍 Climate and Soil Types</h3>
        <p className="guide-info-text">
          Understanding the right climate and soil type is essential for selecting the best plants. Here are some insights:
        </p>
        <div className="info-cards">
          <div className="info-card">
            <h4 className="info-card-title">Tropical Climate</h4>
            <p className="info-card-text">Best for plants like Banana, Mango, and Papaya. Tropical climates are characterized by high humidity and temperatures year-round.</p>
          </div>
          <div className="info-card">
            <h4 className="info-card-title">Temperate Climate</h4>
            <p className="info-card-text">Great for Apple, Cherry, and Grapes. Temperate climates experience distinct seasons with cold winters and warm summers.</p>
          </div>
          <div className="info-card">
            <h4 className="info-card-title">Arid Climate</h4>
            <p className="info-card-text">Ideal for Cactus, Aloe Vera. Arid climates are dry and hot with limited rainfall, making them perfect for drought-resistant plants.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmersGuide;
