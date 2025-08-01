import React from 'react';
import { useCart } from '../CartContext';
import ProductCard from './ProductCard';

const LikedProductsPage = ({ setCurrentPage }) => {
  const { wishlist } = useCart();
  return (
    <div className="container">
      <header className="product-list-header">
        <h1>Liked Products</h1>
        <button onClick={() => setCurrentPage('products')} className="btn-primary" style={{marginBottom: '1rem'}}>
          Back to Products
        </button>
      </header>
      {wishlist.length > 0 ? (
        <div className="product-grid">
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No Liked Products</h2>
          <p>You haven't liked any products yet.</p>
        </div>
      )}
    </div>
  );
};

export default LikedProductsPage;
