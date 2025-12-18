import React, { useState } from "react";

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    // For now, simulate status
    if (orderId.trim() === "") {
      alert("Please enter an Order ID");
      return;
    }
    setStatus(`Order #${orderId} is currently in transit`);
  };

  return (
    <div className="track-order-page container">
      <h1>Track Your Order</h1>
      <p>Enter your order ID below to see its current status.</p>

      <form onSubmit={handleTrack} className="track-order-form">
        <input
          type="text"
          placeholder="Enter Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />
        <button type="submit" className="primary-btn">Track</button>
      </form>

      {status && <div className="order-status">{status}</div>}
    </div>
  );
};

export default TrackOrder;
