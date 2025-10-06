import React, { useState } from 'react';
import './InsectFinder.css';

const InsectFinder = () => {
  const [image, setImage] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = "https://insect.kindwise.com/api/v1";
  const API_KEY = "i3iHFI9XHVyyZPaU0PeAdWFRrlcrjwSxYD5furgqfQcYw1z8DO";

  const identifyInsect = async () => {
    if (!image) {
      alert('Please upload an image');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('images', image);

    try {
      const response = await fetch(`${API_URL}/identify`, {
        method: 'POST',
        headers: { 'Api-Key': API_KEY },
        body: formData,
      });

      const data = await response.json();
      setResults(data?.result?.suggestions || []);
    } catch (err) {
      console.error(err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="insect-page">
      <div className="insect-container fade-in">
      <div className="page-header">
  <h1>🐞 Insect Finder <span className="beta-badge">BETA</span></h1>
  <p>This feature is currently in beta. Improvements are ongoing to enhance accuracy and performance.</p>
</div>

        <p>This tool helps identify insects using AI – currently in demo mode.</p>
      </div>

      <div className="upload-section fade-in">
        <h2>Upload Insect Image</h2>
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button onClick={identifyInsect} disabled={loading}>
          {loading ? "Identifying..." : "Identify Insect"}
        </button>
      </div>

      {results.length > 0 && (
        <div className="result-section fade-in">
          <h2>🔍 Results</h2>
          {results.map((res, idx) => (
            <div key={idx} className="result-card">
              <h3>{res.name}</h3>
              {res.images?.[0]?.url && (
                <img src={res.images[0].url} alt={res.name} />
              )}
              <p>{res.description}</p>
              <p><strong>Probability:</strong> {res.probability}%</p>
            </div>
          ))}
        </div>
      )}

      <div className="info-section fade-in">
        <h2>📘 How It Works</h2>
        <p>Upload a photo of an insect and AI will return possible matches with name, image, and description.</p>
        <ul>
          <li>Helps farmers identify pests</li>
          <li>Improves crop protection</li>
          <li>Simple to use</li>
        </ul>
      </div>
    </div>
  );
};

export default InsectFinder;
