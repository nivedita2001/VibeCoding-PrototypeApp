import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Products from './components/Products';
import ProductDetails from './components/ProductDetails';
import ShoppingCart from './components/ShoppingCart';
import Checkout from './components/Checkout';
import ThankYou from './components/ThankYou';
import './App.css';

const sampleProducts = [
  { id: 1, name: 'Apple', description: 'Crisp and sweet', price: 1.0, unit: 'each', emoji: '🍎' },
  { id: 2, name: 'Banana', description: 'Soft and rich in potassium', price: 0.5, unit: 'each', emoji: '🍌' },
  { id: 3, name: 'Orange', description: 'Juicy and tangy', price: 0.8, unit: 'each', emoji: '🍊' },
  { id: 4, name: 'Grape', description: 'Small and seedless', price: 2.0, unit: 'lb', emoji: '🍇' },
  { id: 5, name: 'Watermelon', description: 'Refreshing and hydrating', price: 4.0, unit: 'each', emoji: '🍉' },
  { id: 6, name: 'Lemon', description: 'Tart and zesty', price: 0.6, unit: 'each', emoji: '🍋' },
  { id: 7, name: 'Strawberry', description: 'Sweet and fragrant', price: 3.0, unit: 'lb', emoji: '🍓' },
  { id: 8, name: 'Pineapple', description: 'Tropical and tangy', price: 2.5, unit: 'each', emoji: '🍍' },
  { id: 9, name: 'Peach', description: 'Soft and juicy', price: 1.2, unit: 'each', emoji: '🍑' },
  { id: 10, name: 'Cherry', description: 'Sweet and tart', price: 3.5, unit: 'lb', emoji: '🍒' },
];


function App() {
  const [page, setPage] = useState('products');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [showThankYou, setShowThankYou] = useState(false);

  const handleAddToCart = (product, quantity) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const handleUpdateCart = (productId, quantity) => {
    setCart(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ).filter(item => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };


  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setPage('details');
  };

  // Intercept nav bar page changes for 'details'
  const handleSetPage = (nextPage) => {
    if (nextPage === 'details' && !selectedProduct) {
      alert('Please select a product to view details.');
      return;
    }
    setPage(nextPage);
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
    setPage('products');
  };


  const handleProcessOrder = () => {
    setCart([]);
    setSelectedProduct(null);
    setShowThankYou(true);
    setPage('thankyou');
  };


  return (
    <div className="app-container">
      <Navigation page={page} setPage={handleSetPage} />
      <main className="main-content">
        {page === 'products' && (
          <Products products={sampleProducts} onSelect={handleSelectProduct} onAddToCart={handleAddToCart} />
        )}
        {page === 'details' && selectedProduct && (
          <ProductDetails product={selectedProduct} onBack={handleBackToProducts} onAddToCart={handleAddToCart} />
        )}
        {page === 'cart' && (
          <ShoppingCart cart={cart} onUpdate={handleUpdateCart} onRemove={handleRemoveFromCart} onCheckout={() => setPage('checkout')} />
        )}
        {page === 'checkout' && (
          <Checkout cart={cart} onProcessOrder={handleProcessOrder} />
        )}
        {page === 'thankyou' && showThankYou && (
          <ThankYou onBack={() => { setShowThankYou(false); setPage('products'); }} />
        )}
      </main>
    </div>
  );
}

export default App;
