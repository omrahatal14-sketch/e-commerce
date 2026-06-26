import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await loadRazorpay();
      if (!res) {
        setError('Razorpay SDK failed to load. Are you online?');
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        }
      };

      // 1. Create order on backend
      const { data: orderDataRes } = await axios.post('http://localhost:5000/api/payment/create-order', {
        amount: getCartTotal()
      }, config);

      // 2. Open Razorpay Widget
      const options = {
        key: 'rzp_test_StEbiz5r9nQVPm',
        amount: orderDataRes.amount,
        currency: orderDataRes.currency,
        name: 'AeroStore',
        description: 'Order Payment',
        order_id: orderDataRes.id,
        handler: async function (response) {
          try {
            // 3. Verify Payment
            await axios.post('http://localhost:5000/api/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            }, config);

            // 4. Save Order in DB
            const finalOrderData = {
              orderItems: cart.map(item => ({
                product_id: item.id,
                quantity: item.quantity,
                price: item.price
              })),
              totalPrice: getCartTotal()
            };
            await axios.post('http://localhost:5000/api/orders', finalOrderData, config);
            setSuccess(true);
            clearCart();
          } catch (err) {
            setError(err.response?.data?.message || 'Payment verification failed');
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: {
          color: '#6366f1'
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to initialize payment');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px' }}>
          <CheckCircle size={64} style={{ color: 'var(--accent)', margin: '0 auto 1.5rem auto' }} />
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Order Placed Successfully!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Thank you for shopping with AeroStore. We are processing your order.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Checkout</h1>
      
      {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>{error}</div>}
      
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Shipping Information</h3>
        <p style={{ marginBottom: '0.5rem' }}><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>* Shipping address will be collected via payment gateway in production.</p>
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h3>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <div>
              <p style={{ fontWeight: '500' }}>{item.name}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Qty: {item.quantity}</p>
            </div>
            <p style={{ fontWeight: '500' }}>${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
          <span>Total:</span>
          <span style={{ color: 'var(--primary)' }}>${getCartTotal().toFixed(2)}</span>
        </div>
        
        <button 
          onClick={handlePlaceOrder} 
          disabled={loading}
          className="btn-accent" 
          style={{ width: '100%', marginTop: '2rem', padding: '1rem', fontSize: '1.1rem' }}
        >
          {loading ? 'Processing...' : 'Pay with Razorpay'}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
