import React, { useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import sampleProducts from "../mock/products";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const product =
    sampleProducts.find((p) => String(p.id) === id) || sampleProducts[0];

  // Buy Now: add product to cart and go to checkout
  const handleBuyNow = () => {
    addToCart(product); 
    navigate("/checkout"); // ✅ navigate to Checkout page
  };

  return (
    <section className="product-details-container">
      <div className="product-details">
        {/* Image */}
        <div
          className={`pd-gallery ${product.title === "Nike Sneakers" ? "nike-img" : ""}`}
        >
          <img src={product.img} alt={product.title} />
        </div>

        {/* Info */}
        <div className="pd-info">
          <h1>{product.title}</h1>
          <p className="pd-price">₦{product.price.toLocaleString()}</p>
          {product.oldPrice && (
            <p className="pd-old">₦{product.oldPrice.toLocaleString()}</p>
          )}
          <p className="pd-location">Location: {product.location}</p>

          <div className="pd-actions">
            {/* Buy Now navigates to Checkout */}
            <button className="primary-btn" onClick={handleBuyNow}>
              Buy Now
            </button>

            {/* Add to Cart triggers popup */}
            <button className="secondary-btn" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>

          {/* Description */}
          <div className="pd-description">
            <h3>Product Details</h3>
            <p>{product.description}</p>
          </div>

          <div className="back-link">
            <Link to="/marketplace">← Back to Marketplace</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
