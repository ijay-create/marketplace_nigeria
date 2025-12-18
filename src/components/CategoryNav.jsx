import React from "react";
import { useNavigate } from "react-router-dom";

// List of categories
const categories = [
  "Phones & Tablets",
  "Electronics",
  "Fashion",
  "Home & Office",
  "Beauty",
  "Supermarket",
  "Automobile",
  "Sports"
];

const CategoryNav = () => {
  const navigate = useNavigate(); // React Router hook to navigate

  // Function to handle click
  const handleClick = (category) => {
    // Navigate to marketplace page with selected category in URL
    navigate(`/marketplace?category=${encodeURIComponent(category)}`);
  };

  return (
    <div className="category-nav">
      <div className="container">
        <ul>
          {categories.map((c) => (
            <li
              key={c}
              onClick={() => handleClick(c)} // Make it clickable
              style={{ cursor: "pointer" }}  // Shows pointer on hover
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CategoryNav;