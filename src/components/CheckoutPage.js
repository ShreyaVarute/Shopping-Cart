import React, { useState } from 'react';
import { useCart } from '../CartContext';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const CheckoutOrderSummary = () => {
  const { cartItems, getTotalPrice } = useCart();
  const totalPrice = getTotalPrice();
  const shipping = totalPrice > 10000 || totalPrice === 0 ? 0 : 100;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;

  return (
    <div className="checkout-summary">
      <h3>Order Summary</h3>
      <div className="summary-items">
        {cartItems.map(item => (
          <div key={item.id} className="summary-item">
            <img src={item.image} alt={item.title} />
            <div className="item-info">
              <span className="item-title">{item.title}</span>
              <span className="item-qty">Qty: {item.quantity}</span>
            </div>
            <span className="item-price">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
          </div>
        ))}
      </div>
      <div className="summary-line">
        <span>Subtotal</span>
        <span>₹{totalPrice.toLocaleString('en-IN')}</span>
      </div>
      <div className="summary-line">
        <span>Shipping</span>
        <span>{shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`}</span>
      </div>
      <div className="summary-line">
        <span>Tax</span>
        <span>₹{tax.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
      </div>
      <div className="summary-line total">
        <span>Total</span>
        <span>₹{finalTotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
      </div>
    </div>
  );
};

const CheckoutPage = ({ setCurrentPage }) => {
  const [step, setStep] = useState('shipping');
  const [shippingDetails, setShippingDetails] = useState({
    name: '',
    address: '',
    city: '',
    zip: '',
    email: ''
  });
  const [orderId, setOrderId] = useState(null);
  const { clearCart } = useCart();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (Object.values(shippingDetails).some(val => val.trim() === '')) {
      alert('Please fill out all shipping fields.');
      return;
    }
    setStep('payment');
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    console.log('Processing payment...');
    const newOrderId = `ORD-${Date.now()}`;
    setOrderId(newOrderId);
    clearCart();
    setStep('confirmation');
  };

  const steps = ['Shipping', 'Payment', 'Confirmation'];
  const currentStepIndex = steps.indexOf(step.charAt(0).toUpperCase() + step.slice(1));

  return (
    <div className="container checkout-page-container">
      <div className="checkout-steps">
        {steps.map((s, index) => (
          <div
            key={s}
            className={`step ${index === currentStepIndex ? 'active' : ''} ${index < currentStepIndex ? 'completed' : ''}`}
          >
            <div className="step-number">{index < currentStepIndex ? <CheckCircle size={24}/> : index + 1}</div>
            <div className="step-label">{s}</div>
          </div>
        ))}
      </div>

      {step === 'shipping' && (
        <div className="checkout-layout">
          <div className="checkout-main">
            <h2>Shipping Information</h2>
            <form id="shipping-form" onSubmit={handleShippingSubmit} className="checkout-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" name="name" id="name" value={shippingDetails.name} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" name="email" id="email" value={shippingDetails.email} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="address">Street Address</label>
                <input type="text" name="address" id="address" value={shippingDetails.address} onChange={handleInputChange} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input type="text" name="city" id="city" value={shippingDetails.city} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="zip">ZIP / Postal Code</label>
                  <input type="text" name="zip" id="zip" value={shippingDetails.zip} onChange={handleInputChange} required />
                </div>
              </div>
            </form>
          </div>
          <div className="checkout-sidebar">
            <CheckoutOrderSummary />
            <button
              type="submit"
              form="shipping-form"
              className="btn-primary full-width"
              style={{ backgroundColor: '#1b82ddff', borderColor: '#093202ff', color: '#fff', transition: 'background 0.2s' }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = '#06af0bff'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = '#1b82ddff'}
            >
              Continue to Payment
            </button>
          </div>
        </div>
      )}

      {step === 'payment' && (
        <div className="checkout-layout">
           <div className="checkout-main">
            <h2>Payment Details</h2>
            <form id="payment-form" onSubmit={handlePaymentSubmit} className="checkout-form">
              <div className="form-group">
                <label htmlFor="cardName">Cardholder Name</label>
                <input type="text" name="cardName" id="cardName" placeholder="Name on Card" required />
              </div>
              <div className="form-group">
                <label htmlFor="cardNumber">Card Number</label>
                <input type="text" name="cardNumber" id="cardNumber" placeholder="1234 5678 9012 3456" maxLength="19" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiry">Expiry Date</label>
                  <input type="text" name="expiry" id="expiry" placeholder="MM/YY" maxLength="5" required />
                </div>
                <div className="form-group">
                  <label htmlFor="cvv">CVV</label>
                  <input type="password" name="cvv" id="cvv" placeholder="123" maxLength="4" required />
                </div>
              </div>
            </form>
           </div>
           <div className="checkout-sidebar">
            <CheckoutOrderSummary />
            <button
              type="submit"
              form="payment-form"
              className="btn-primary full-width"
              style={{ backgroundColor: '#1b82ddff', borderColor: '#093202ff', color: '#fff', transition: 'background 0.2s' }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = '#059a09'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = '#1b82ddff'}
            >
              Complete Order
            </button>
            <button onClick={() => setStep('shipping')} className="btn-secondary full-width">
              Back to Shipping
            </button>
           </div>
        </div>
      )}
      
      {step === 'confirmation' && (
        <div className="confirmation-container">
          <div className="confirmation-box">
            <CheckCircle size={64} className="confirmation-icon"/>
            <h2>Thank You For Your Order!</h2>
            <p>Your order has been placed successfully.</p>
            <p className="order-id">Order ID: <strong>{orderId}</strong></p>
            <p>A confirmation email has been sent to {shippingDetails.email}.</p>
            <button onClick={() => setCurrentPage('products')} className="btn-primary">
              <ArrowLeft size={16}/> Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;