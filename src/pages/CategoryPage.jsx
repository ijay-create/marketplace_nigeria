import React from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import sampleProducts from "../mock/products";

const CategoryPage = () => {
  const { name } = useParams();

  const products = sampleProducts.filter(
    (item) => item.category.toLowerCase() === name.toLowerCase()
  );

  return (
    <section className="category-page">
      <h2>{name}</h2>

      <div className="product-grid">
        {products.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>

      {products.length === 0 && <p>No products found in this category.</p>}
    </section>
  );
};

export default CategoryPage;
