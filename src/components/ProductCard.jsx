import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ item }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleBuyNow = () => {
    addToCart(item);
    navigate("/cart");
  };

  return (
    <div className="product-card">
      {/* Discount Badge */}
      {item.discount && (
        <span className="pc-discount">-{item.discount}%</span>
      )}

      {/* Product Image */}
      <Link to={`/marketplace/${item.id}`}>
        <div className="pc-img">
          <img src={item.img} alt={item.name} />
        </div>
      </Link>

      {/* Product Name */}
      <h4 className="pc-title" title={item.name}>
        {item.name}
      </h4>

      {/* Brand */}
      {item.brand && <p className="pc-brand">{item.brand}</p>}

      {/* Price Info */}
      <div className="pc-meta">
        <span className="price">₦{item.price.toLocaleString()}</span>
        {item.oldPrice && (
          <span className="old-price">₦{item.oldPrice.toLocaleString()}</span>
        )}
      </div>

      {/* Location */}
      {item.location && <div className="pc-location">{item.location}</div>}

      {/* Ratings */}
      {item.rating && (
        <div className="pc-rating">
          <span className="stars">
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={i < Math.floor(item.rating) ? "star filled" : "star"}
              >
                ★
              </span>
            ))}
          </span>
          {item.reviews && <span className="reviews">({item.reviews})</span>}
        </div>
      )}

      {/* Actions */}
      <div className="pc-actions">
        <button className="small-btn" onClick={() => addToCart(item)}>
          Add to Cart
        </button>
        <button className="link-btn" onClick={handleBuyNow}>
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
