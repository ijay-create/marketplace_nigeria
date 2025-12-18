import React, { useMemo, useContext } from "react";
import { useLocation } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";
import ProductGrid from "../components/ProductGrid";
import sampleProducts from "../mock/products";
import { CartContext } from "../context/CartContext";

const Marketplace = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);

  const category = query.get("category") || "All";
  const searchTerm = query.get("q")?.toLowerCase() || "";

  const { addToCart } = useContext(CartContext); // use global cart

  // Filter products based on category AND search term
  const filteredProducts = useMemo(() => {
    let products = sampleProducts;

    if (category !== "All") {
      products = products.filter((p) => p.category === category);
    }

    if (searchTerm) {
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm) ||
          p.brand.toLowerCase().includes(searchTerm) ||
          p.category.toLowerCase().includes(searchTerm)
      );
    }

    return products;
  }, [category, searchTerm]);

  return (
    <div className="marketplace">
      {/* Hero slider at the top */}
      <HeroSlider />

      <h2>
        {searchTerm
          ? `Results for "${searchTerm}"`
          : `${category} Products`}
      </h2>

      {/* Pass addToCart from context to ProductGrid */}
      <ProductGrid items={filteredProducts} onAddToCart={addToCart} />
    </div>
  );
};

export default Marketplace;
