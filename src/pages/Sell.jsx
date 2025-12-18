import React, { useState } from "react";

const Sell = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Your product "${title}" has been submitted for sale!`);
    setTitle("");
    setPrice("");
    setCategory("");
  };

  return (
    <div className="sell-page container">
      <h1>Sell on Marketplace Nigeria</h1>
      <p>Fill in the form below to list your product for sale.</p>

      <form onSubmit={handleSubmit} className="sell-form">
        <input
          type="text"
          placeholder="Product Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price (₦)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <button type="submit" className="primary-btn">Submit Product</button>
      </form>
    </div>
  );
};

export default Sell;
