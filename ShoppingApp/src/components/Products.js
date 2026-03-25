import React, { useState } from 'react';
import './Products.css';

function Products({ products, onSelect, onAddToCart }) {
  const [quantities, setQuantities] = useState({});

  const handleChange = (id, value) => {
    setQuantities(q => ({ ...q, [id]: Math.max(1, Number(value) || 1) }));
  };

  return (
    <div className="products-page">
      <h2>Products</h2>
      <div className="products-list">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <span className="emoji">{product.emoji}</span>
            <div className="info">
              <div className="name" onClick={() => onSelect(product)}>{product.name}</div>
              <div className="price">${product.price.toFixed(2)}/{product.unit}</div>
            </div>
            <input
              type="number"
              min="1"
              value={quantities[product.id] || 1}
              onChange={e => handleChange(product.id, e.target.value)}
              className="qty-input"
            />
            <button onClick={() => onAddToCart(product, quantities[product.id] || 1)}>
              Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
