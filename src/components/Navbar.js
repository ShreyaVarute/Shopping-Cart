import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../CartContext';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav className="navbar">
      <button onClick={() => setCurrentPage('products')} className="nav-brand">
        ShopEasy
      </button>
      <div className="nav-links">
        <button
          onClick={() => setCurrentPage('products')}
          className={currentPage === 'products' ? 'active' : ''}
        >
          Products
        </button>
        <button
          onClick={() => setCurrentPage('liked')}
          className={currentPage === 'liked' ? 'active' : ''}
        >
          Liked Products
        </button>
        <button
          onClick={() => setCurrentPage('cart')}
          className={`nav-cart-button ${currentPage === 'cart' ? 'active' : ''}`}
        >
          <ShoppingCart size={22} />
          <span>Cart</span>
          {totalItems > 0 && (
            <span className="cart-badge">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;