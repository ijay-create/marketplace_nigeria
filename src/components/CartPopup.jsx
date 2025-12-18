import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const CartPopup = () => {
  const { lastAdded, showPopup } = useContext(CartContext);

  if (!showPopup || !lastAdded) return null;

  return (
    <div className="cart-popup">
      <img src={lastAdded.img} alt={lastAdded.title} />
      <div>
        <p><strong>{lastAdded.title}</strong> added to cart</p>
        <p>₦{lastAdded.price.toLocaleString()}</p>
      </div>
      <Link to="/cart" className="view-cart-btn">View Cart</Link>
    </div>
  );
};

export default CartPopup;
