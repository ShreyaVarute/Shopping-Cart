// src/components/ProductList.js

import React, { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import ProductCard from './ProductCard';
import { sampleProducts } from '../data/products';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setProducts(sampleProducts);
      setLoading(false);
    }, 500);
  }, []);

  const filteredProducts = products
    .filter(product =>
      (filter === 'all' || product.category === filter) &&
      product.title?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'rating': return b.rating.rate - a.rating.rate;
        default: return a.title.localeCompare(b.title);
      }
    });

  const categories = [
    'all',
    ...new Set(
      sampleProducts
        .map(p => p.category)
        .filter(category => typeof category === 'string' && category.trim() !== '')
    ),
  ];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading amazing products...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="product-list-header">
        <h1>Discover Our Products</h1>
      </header>

      <div className="filter-controls">
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={filter === category ? 'active' : ''}
            >
              {typeof category === 'string'
                ? category.charAt(0).toUpperCase() + category.slice(1)
                : 'Unknown'}
            </button>
          ))}
        </div>

        <div className="search-sort-controls">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-bar"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <ShoppingCart size={64} />
          <h2>No Products Found</h2>
          <p>Your search and filter combination yielded no results.</p>
          <button className="btn-primary" onClick={() => { setFilter('all'); setSearchTerm(''); }}>
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;
