import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

const Checkout = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const navigate = useNavigate();

  if (cart.length === 0)
    return (
      <div className="checkout-page empty">
        <h2>Your cart is empty</h2>
        <Link to="/marketplace" className="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    );

  // Calculate total based on quantities
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>

      <div className="checkout-items">
        {cart.map((item) => (
          <div key={item.id} className="checkout-item">
            <img src={item.img} alt={item.title} className="checkout-img" />
            <div className="checkout-info">
              <h4>{item.title}</h4>
              <p className="checkout-price">₦{item.price.toLocaleString()}</p>

              {/* Quantity controls */}
              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)}>+</button>
              </div>

              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="checkout-summary">
        <h3>Total: ₦{total.toLocaleString()}</h3>
        <button className="checkout-btn" onClick={() => navigate("/payment")}>
          Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default Checkout;
