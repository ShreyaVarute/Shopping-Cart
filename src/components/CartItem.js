import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.title}
        className="cart-item-image"
      />
      <div className="cart-item-details">
        <h3>{item.title}</h3>
        <p>₹{item.price.toLocaleString('en-IN')}</p>
      </div>
      <div className="quantity-controls">
        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
          <Minus size={16} />
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
          <Plus size={16} />
        </button>
      </div>
      <p className="cart-item-subtotal">
        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
      </p>
      <button onClick={() => removeFromCart(item.id)} className="remove-item-btn">
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default CartItem;