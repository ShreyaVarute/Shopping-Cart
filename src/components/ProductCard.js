import React, { useState } from 'react';
import { Plus, Star, Heart } from 'lucide-react';
import { useCart } from '../CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const isInWishlist = wishlist.some(item => item.id === product.id);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };
  const renderStars = () => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={16}
        fill={i < Math.round(product.rating.rate) ? 'currentColor' : 'none'}
      />
    ));
  };

  return (
    <div className="product-card">
      <div className="card-image-container">
        <img
          src={product.image}
          alt={product.title}
          className="card-image"
          style={product.title === "Bluetooth Speaker" ? { objectFit: "unset" } : {}}
        />
        <button
          onClick={handleToggleWishlist}
          className={`wishlist-toggle ${isInWishlist ? 'in-wishlist' : ''}`}
          aria-label="Toggle Wishlist"
        >
          <Heart size={20} />
        </button>
        {showSuccess && (
          <div className="card-success-overlay">
            <span>Added to Cart! ✅</span>
          </div>
        )}
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>
        <div className="card-rating">
          <span className="star-rating">{renderStars()}</span>
          <span>{product.rating.rate} ({product.rating.count} reviews)</span>
        </div>
        <p className="card-description">{product.description}</p>
        <div className="card-footer">
          <span className="card-price">₹{product.price.toLocaleString('en-IN')}</span>
          <button
            onClick={handleAddToCart}
            className="add-to-cart-btn"
          >
            <Plus size={18} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;