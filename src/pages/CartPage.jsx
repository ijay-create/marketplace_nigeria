import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartPage = () => {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useContext(CartContext);

  if (cart.length === 0)
    return <h2>Your cart is empty</h2>;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-page">
      <h2>Your Cart ({cart.length})</h2>

      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.img} alt={item.title} className="cart-img" />
            
            <div className="cart-info">
              <h4>{item.title}</h4>
              <p>Price: ₦{item.price.toLocaleString()}</p>
              <p>Location: {item.location}</p>
              <p>{item.description}</p>

              {/* Quantity Controls */}
              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)}>+</button>
              </div>
            </div>

            <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <h3>Total: ₦{total.toLocaleString()}</h3>
    </div>
  );
};

export default CartPage;
