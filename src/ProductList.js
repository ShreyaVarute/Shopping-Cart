import React, { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';
import { useCart } from './CartProvider';

const ProductList = () => {
  const { products, wishlist } = useCart();
  const [showLiked, setShowLiked] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    setFilteredProducts(
      (showLiked ? wishlist : products).filter(product => {
        const matchesCategory = filter === 'all' || product.category === filter;
        const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
      }).sort((a, b) => {
        switch (sortBy) {
          case 'price-low':
            return a.price - b.price;
          case 'price-high':
            return b.price - a.price;
          case 'rating':
            return b.rating.rate - a.rating.rate;
          default:
            return a.title.localeCompare(b.title);
        }
      })
    );
  }, [showLiked, products, wishlist, filter, searchTerm, sortBy]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Discover Our Products
        </h1>
        <div className="mb-4 flex justify-end">
          <button
            onClick={() => setShowLiked(liked => !liked)}
            className={`px-4 py-2 rounded-full transition-all mr-2 ${
              showLiked
                ? 'bg-pink-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-200 shadow-md'
            }`}
          >
            {showLiked ? 'Show All Products' : 'Show Liked Products'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div className="ProductCard" key={product.id}>
              <ProductCard product={{ ...product, priceDisplay: `₹${product.price.toLocaleString('en-IN')}` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;