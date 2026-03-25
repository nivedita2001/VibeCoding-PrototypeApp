import React, { useState } from 'react';
import './ProductDetails.css';

function ProductDetails({ product, onBack, onAddToCart }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="details-page">
      <h2>Product Details</h2>
      <div className="details-card">
        <span className="emoji">{product.emoji}</span>
        <div className="name">{product.name}</div>
        <div className="desc">Description: {product.description}</div>
        <div className="price">Price: ${product.price.toFixed(2)}/{product.unit}</div>
        <input
          type="number"
          min="1"
          value={qty}
          onChange={e => setQty(Math.max(1, Number(e.target.value) || 1))}
          className="qty-input"
        />
        <button onClick={() => onAddToCart(product, qty)}>Add to Cart</button>
        <button className="back-btn" onClick={onBack}>Back to Products</button>
      </div>
    </div>
  );
}

export default ProductDetails;
