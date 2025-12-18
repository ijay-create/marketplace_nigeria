import React from "react";
import ProductCard from "./ProductCard";

/**
 * ProductGrid
 * 
 * Props:
 * - items: array of products to display
 * - onAddToCart: function to add a product to the cart
 */
const ProductGrid = ({ items, onAddToCart }) => (
  <div className="grid">
    {items.map((p) => (
      <ProductCard
        key={p.id}
        item={p}
        onAddToCart={onAddToCart} // pass down the cart function
      />
    ))}
  </div>
);

export default ProductGrid;
