import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

const Payment = () => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [expiry, setExpiry] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = (e) => {
    e.preventDefault();
    alert(`Payment of ₦${total.toLocaleString()} successful!`);
    navigate("/marketplace"); // redirect after "payment"
  };

  if (cart.length === 0)
    return (
      <div className="payment-page empty">
        <h2>Your cart is empty</h2>
        <Link to="/marketplace" className="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    );

  return (
    <div className="payment-page">
      <h2>Payment</h2>
      <div className="payment-container">
        <div className="payment-cart">
          <h3>Order Summary</h3>
          {cart.map((item) => (
            <div key={item.id} className="payment-item">
              <img src={item.img} alt={item.title} />
              <div>
                <p>{item.title}</p>
                <p>₦{item.price.toLocaleString()} x {item.quantity}</p>
              </div>
            </div>
          ))}
          <h4>Total: ₦{total.toLocaleString()}</h4>
        </div>

        <form className="payment-form" onSubmit={handlePayment}>
          <h3>Payment Details</h3>
          <label>
            Name on Card
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Card Number
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              required
            />
          </label>
          <label>
            Expiry Date
            <input
              type="text"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              required
            />
          </label>
          <label>
            CVV
            <input
              type="text"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              required
            />
          </label>
          <button type="submit" className="checkout-btn">
            Pay ₦{total.toLocaleString()}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Payment;
