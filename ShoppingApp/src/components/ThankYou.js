import React from 'react';

function ThankYou({ onBack }) {
  return (
    <div className="thankyou-page">
      <h2>Thank You!</h2>
      <p>Your order has been processed successfully.</p>
      <button onClick={onBack}>Back to Products</button>
    </div>
  );
}

export default ThankYou;
