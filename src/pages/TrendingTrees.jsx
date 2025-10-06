import React from "react";
import { motion } from "framer-motion";
import './TrendingTrees.css';

const trendingTrees = [
  {
    name: "Neem Tree",
    image:
      "https://i.pinimg.com/736x/22/3a/a2/223aa27f9beb9e0c127dd336f9aee04e.jpg",
    description: "Neem trees are known for their medicinal properties and are widely used in traditional remedies.",
    fact: "Neem is often called the 'village pharmacy' because of its versatile health benefits.",
  },
  {
    name: "Banyan Tree",
    image:
      "https://i.pinimg.com/736x/85/4a/5d/854a5d8a32f940e61b95b8ed431fb41a.jpg",
    description: "The Banyan tree is famous for its aerial prop roots and large, spreading canopy.",
    fact: "Banyan trees can grow to be over 100 feet tall and live for hundreds of years.",
  },
  {
    name: "Peepal Tree",
    image:
      "https://i.pinimg.com/736x/f0/ee/43/f0ee435a17a70e7131675cee4d16918b.jpg",
    description: "The Peepal tree is sacred to many cultures and is known for its air-purifying properties.",
    fact: "Peepal trees are believed to bring good fortune and are often found in temples.",
  },
];

const trendingArticles = [
  {
    title: "The Benefits of Planting Neem Trees",
    link: "#",
  },
  {
    title: "How Banyan Trees Provide Shelter to Wildlife",
    link: "#",
  },
  {
    title: "Peepal Tree: A Sacred Symbol in Various Cultures",
    link: "#",
  },
];

const userReviews = [
  {
    name: "Alice Green",
    review: "The Banyan tree in my backyard is thriving. It's amazing how much shade it provides.",
  },
  {
    name: "John Doe",
    review: "I planted a Neem tree last year, and it's growing really well. Highly recommend it for its health benefits.",
  },
  {
    name: "Sarah Oak",
    review: "Peepal trees are beautiful and provide great air purification. Love having one in my garden!",
  },
];

const TrendingTrees = () => {
  return (
    <div className="trending-trees-page">
      <h2 className="page-title">🌿 Trending Trees</h2>

      {/* Tree Cards Section */}
      <div className="grid-container">
        {trendingTrees.map((tree, index) => (
          <motion.div
            key={index}
            className="tree-card"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={tree.image}
              alt={tree.name}
              className="tree-image"
            />
            <h3 className="tree-title">{tree.name}</h3>
            <p className="tree-description">{tree.description}</p>
            <p className="tree-fact">{tree.fact}</p>
          </motion.div>
        ))}
      </div>

      {/* Featured Articles Section */}
      <div className="section-container">
        <h3 className="section-title">📚 Featured Articles</h3>
        <ul className="article-list">
          {trendingArticles.map((article, index) => (
            <li key={index} className="article-item">
              <a href={article.link} className="article-link">
                {article.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* User Reviews Section */}
      <div className="section-container">
        <h3 className="section-title">🗣️ User Reviews</h3>
        <div className="review-list">
          {userReviews.map((review, index) => (
            <div key={index} className="review-item">
              <h4 className="reviewer-name">{review.name}</h4>
              <p className="review-text">{review.review}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingTrees;
