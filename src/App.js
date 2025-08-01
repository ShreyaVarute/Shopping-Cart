// src/App.js
import React, { useState } from 'react';
import { CartProvider } from './CartContext';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import CartPage from './components/CartPage';
import CheckoutPage from './components/CheckoutPage'; // <-- Import CheckoutPage
import LikedProductsPage from './components/LikedProductsPage'; // new import

import './styles.css';

const App = () => {
  const [currentPage, setCurrentPage] = useState('products'); // 'products', 'cart', or 'checkout'
  const [showLiked, setShowLiked] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'cart':
        return <CartPage setCurrentPage={setCurrentPage} />;
      case 'checkout': // <-- Add this case
        return <CheckoutPage setCurrentPage={setCurrentPage} />;
      case 'liked': // <-- Add this case for liked products
        return <LikedProductsPage setCurrentPage={setCurrentPage} />;
      case 'products':
      default:
        return <ProductList showLiked={showLiked} setShowLiked={setShowLiked} />;
    }
  };

  return (
    <CartProvider>
      <div className="app-container">
        <Navbar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          showLiked={showLiked}
          setShowLiked={setShowLiked}
        />
        <main>
          {renderPage()}
        </main>
      </div>
    </CartProvider>
  );
}

export default App;