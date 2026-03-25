import React, { useState } from 'react';
import './ShoppingCart.css';

function ShoppingCart({ cart, onUpdate, onRemove, onCheckout }) {
  const [quantities, setQuantities] = useState(
    Object.fromEntries(cart.map(item => [item.id, item.quantity]))
  );

  const handleChange = (id, value) => {
    setQuantities(q => ({ ...q, [id]: Math.max(1, Number(value) || 1) }));
  };

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>
      <div className="cart-list">
        {cart.length === 0 && <div>Your cart is empty.</div>}
        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            <span className="emoji">{item.emoji}</span>
            <span className="name">{item.name}</span>
            <input
              type="number"
              min="1"
              value={quantities[item.id] || item.quantity}
              onChange={e => handleChange(item.id, e.target.value)}
              className="qty-input"
            />
            <span className="price">${(item.price * (quantities[item.id] || item.quantity)).toFixed(2)}</span>
            <button onClick={() => onUpdate(item.id, quantities[item.id] || item.quantity)}>Update</button>
            <button className="remove-btn" onClick={() => onRemove(item.id)}>X</button>
          </div>
        ))}
      </div>
      {cart.length > 0 && (
        <button className="checkout-btn" onClick={onCheckout}>Proceed to Checkout</button>
      )}
    </div>
  );
}

export default ShoppingCart;
