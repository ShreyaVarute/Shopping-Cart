import React from 'react';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { useCart } from '../CartContext';
import CartItem from './CartItem';

const OrderSummary = ({ clearCart, proceedToCheckout }) => {
  const { cartItems, getTotalPrice } = useCart();
  const totalPrice = getTotalPrice();
  const shipping = totalPrice > 10000 || totalPrice === 0 ? 0 : 100;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="summary-checkout-container">
      <div className="order-summary">
        <h2>Order Summary</h2>
        <div className="summary-details">
          <div className="summary-line">
            <span>Subtotal ({itemCount} items)</span>
            <span>₹{totalPrice.toLocaleString('en-IN')}</span>
          </div>
          <div className="summary-line">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`}</span>
          </div>
          <div className="summary-line">
            <span>Tax (8%)</span>
            <span>₹{tax.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
          </div>
          <div className="summary-line summary-total">
            <span>Total</span>
            <span>₹{finalTotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
          </div>
        </div>
        {totalPrice > 0 && totalPrice < 10000 && (
          <div className="free-shipping-notice">
            💡 Add ₹{(10000 - totalPrice).toLocaleString('en-IN')} more for FREE shipping!
          </div>
        )}
        <div className="summary-actions">
          <button onClick={proceedToCheckout} className="btn-primary">Proceed to Checkout</button>
          <button onClick={clearCart} className="btn-danger">Clear Cart</button>
        </div>
      </div>
    </div>
  );
};

const CartPage = ({ setCurrentPage }) => {
  const { cartItems, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="empty-state-container">
        <div className="empty-state">
          <ShoppingCart size={80} />
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="btn-primary"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="cart-page">
        <header className="page-header">
          <h1>Shopping Cart</h1>
          <button onClick={() => setCurrentPage('products')} className="back-link">
            <ArrowLeft size={20} />
            <span>Continue Shopping</span>
          </button>
        </header>
        <div className="cart-layout">
          <div className="cart-items-container">
            {cartItems.map(item => <CartItem key={item.id} item={item} />)}
          </div>
          <OrderSummary
            clearCart={clearCart}
            proceedToCheckout={() => setCurrentPage('checkout')}
          />
        </div>
      </div>
    </div>
  );
};

export default CartPage;