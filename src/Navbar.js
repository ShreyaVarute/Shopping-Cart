import React from 'react';
import { useCart } from './CartProvider';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const { cart } = useCart();
  const totalItems = cart ? cart.length : 0;

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => setCurrentPage('products')}
            className="text-xl font-bold hover:text-blue-200 transition-colors"
          >
            ShopEasy
          </button>
          <div className="flex items-center space-x-6">
            <button
              onClick={() => setCurrentPage('products')}
              className={`hover:text-blue-200 transition-colors ${
                currentPage === 'products' ? 'text-blue-200' : ''
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setCurrentPage('cart')}
              className={`flex items-center space-x-2 hover:text-blue-200 transition-colors relative ${
                currentPage === 'cart' ? 'text-blue-200' : ''
              }`}
            >
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;