import React from 'react';
import './Checkout.css';

function Checkout({ cart, onProcessOrder }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <div className="checkout-page">
      <h2>Checkout</h2>
      <div className="checkout-list">
        {cart.map(item => (
          <div className="checkout-item" key={item.id}>
            <span className="emoji">{item.emoji}</span>
            <span className="name">{item.name}</span>
            <span className="qty">x{item.quantity}</span>
            <span className="price">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className="total">Total: ${total.toFixed(2)}</div>
      <button className="process-btn" onClick={onProcessOrder}>Process Order</button>
    </div>
  );
}

export default Checkout;
