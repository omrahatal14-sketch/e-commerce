import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem', background: 'linear-gradient(to right, #6366f1, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Discover Next-Gen Tech
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Explore our curated collection of premium gadgets and accessories designed for the modern lifestyle.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', fontSize: '1.5rem', color: 'var(--primary)' }}>Loading products...</div>
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No products found. Please add products to the database.</div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="glass-card product-card">
              <div className="product-image-container">
                <img src={product.image_url} alt={product.name} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flexGrow: 1 }}>
                <h3 className="product-title">{product.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', flexGrow: 1 }}>
                  {product.description?.substring(0, 80)}...
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                  <span className="product-price">${Number(product.price).toFixed(2)}</span>
                  <button onClick={() => addToCart(product)} className="btn-primary" style={{ padding: '0.5rem 1rem' }}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
