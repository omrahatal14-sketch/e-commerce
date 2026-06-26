import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { Trash2 } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, getCartTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Your cart is empty</h2>
          <Link to="/" className="btn-primary" style={{ display: 'inline-block' }}>Continue Shopping</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 600px' }}>
            {cart.map(item => (
              <div key={item.id} className="glass-card" style={{ display: 'flex', alignItems: 'center', padding: '1rem', marginBottom: '1rem', gap: '1rem' }}>
                <img src={item.image_url} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
                <div style={{ flexGrow: 1 }}>
                  <h3 style={{ fontSize: '1.2rem' }}>{item.name}</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button onClick={() => removeFromCart(item.id)} style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '0.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center' }}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
          
          <div className="glass-card" style={{ flex: '1 1 300px', padding: '2rem', height: 'fit-content' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-muted)' }}>
              <span>Items ({cart.reduce((acc, item) => acc + item.quantity, 0)})</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary)' }}>${getCartTotal().toFixed(2)}</span>
            </div>
            
            {user ? (
              <button onClick={() => navigate('/checkout')} className="btn-accent" style={{ width: '100%' }}>
                Proceed to Checkout
              </button>
            ) : (
              <button onClick={() => navigate('/login')} className="btn-primary" style={{ width: '100%' }}>
                Login to Checkout
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
