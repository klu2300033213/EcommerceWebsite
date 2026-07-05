import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFeaturedProducts, getAllProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import { FiArrowRight, FiTrendingUp, FiShield, FiTruck, FiStar } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

const CATEGORIES = [
  { key: 'laptops', label: 'Laptops', icon: '💻', desc: 'Ultrabooks & Gaming' },
  { key: 'mobiles', label: 'Mobiles', icon: '📱', desc: 'Flagship Phones' },
  { key: 'computers', label: 'Computers', icon: '🖥️', desc: 'Desktops & Workstations' },
  { key: 'pendrives', label: 'Storage', icon: '💾', desc: 'SSDs & Pendrives' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProducts()
      .then(setFeatured)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="hero container" style={{ minHeight: 'calc(100vh - 72px)' }}>
        <div className="hero__bg-orb hero__bg-orb--1" />
        <div className="hero__bg-orb hero__bg-orb--2" />

        <div className="hero__inner" style={{ width: '100%' }}>
          {/* Left Content */}
          <div className="animate-in">
            <div className="hero__eyebrow">
              <HiSparkles size={14} />
              Next-Level Tech Shopping
            </div>
            <h1 className="hero__title">
              Discover the Future of{' '}
              <span className="gradient-text">Tech Shopping</span>
            </h1>
            <p className="hero__desc">
              Explore premium laptops, flagship mobiles, powerhouse computers, and high-speed storage. Best prices, authentic products, lightning-fast delivery.
            </p>
            <div className="hero__actions">
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/products')}>
                Shop Now <FiArrowRight size={18} />
              </button>
              <button className="btn btn-outline btn-lg" onClick={() => navigate('/products?category=laptops')}>
                View Laptops
              </button>
            </div>
            <div className="hero__stats">
              <div>
                <div className="hero__stat-value gradient-text">20+</div>
                <div className="hero__stat-label">Products</div>
              </div>
              <div>
                <div className="hero__stat-value gradient-text">4</div>
                <div className="hero__stat-label">Categories</div>
              </div>
              <div>
                <div className="hero__stat-value gradient-text">100%</div>
                <div className="hero__stat-label">Authentic</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hero__visual">
            <div className="hero__product-showcase">
              <div className="hero__product-card">
                <img
                  src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
                  alt="MacBook Pro"
                  className="hero__product-img"
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>MacBook Pro M3</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 800 }} className="gradient-text">₹1,49,999</div>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => navigate('/products/1')}>
                    View <FiArrowRight size={13} />
                  </button>
                </div>
              </div>
              <div className="hero__floating-badge hero__floating-badge--1">
                ✓ Free Delivery
              </div>
              <div className="hero__floating-badge hero__floating-badge--2">
                ⭐ 4.9 Rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TRUST BADGES ============ */}
      <section style={{ padding: '32px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'rgba(99,102,241,0.03)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', textAlign: 'center' }}>
            {[
              { icon: <FiTruck size={24} />, label: 'Free Delivery', sub: 'On orders above ₹50,000' },
              { icon: <FiShield size={24} />, label: '2 Year Warranty', sub: 'On all products' },
              { icon: <FiStar size={24} />, label: 'Top Rated', sub: '4.9★ avg rating' },
              { icon: <FiTrendingUp size={24} />, label: 'Best Prices', sub: 'Price match guarantee' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{ color: 'var(--primary-light)' }}>{item.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{item.label}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="section container">
        <div className="mb-32">
          <h2 className="section-title gradient-text">Shop by Category</h2>
          <p className="section-subtitle">Find exactly what you're looking for</p>
        </div>
        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.key}
              className="category-card"
              onClick={() => navigate(`/products?category=${cat.key}`)}
            >
              <div className="category-card__icon">{cat.icon}</div>
              <div>
                <div className="category-card__name">{cat.label}</div>
                <div className="category-card__count">{cat.desc}</div>
              </div>
              <FiArrowRight size={16} style={{ color: 'var(--text-muted)', marginTop: 4 }} />
            </div>
          ))}
        </div>
      </section>

      {/* ============ FEATURED PRODUCTS ============ */}
      <section className="section container">
        <div className="flex justify-between items-center mb-32">
          <div>
            <h2 className="section-title gradient-text">Featured Products</h2>
            <p className="section-subtitle">Hand-picked premium items</p>
          </div>
          <button className="btn btn-outline" onClick={() => navigate('/products')}>
            View All <FiArrowRight size={15} />
          </button>
        </div>

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner" />
            <span>Loading products...</span>
          </div>
        ) : featured.length > 0 ? (
          <div className="products-grid">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state__icon">📦</div>
            <div className="empty-state__title">No products yet</div>
            <div className="empty-state__desc">Products will appear here once they are added by the admin.</div>
          </div>
        )}
      </section>

      {/* ============ BANNER ============ */}
      <section style={{ padding: '0 0 64px' }}>
        <div className="container">
          <div style={{
            background: 'var(--grad-primary)',
            borderRadius: 'var(--radius-xl)',
            padding: '48px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '24px',
            flexWrap: 'wrap',
          }}>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, opacity: 0.85, marginBottom: 8, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                🎉 Limited Time Offer
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: 8 }}>
                Get Up to 30% Off
              </h2>
              <p style={{ opacity: 0.85, fontSize: '1rem' }}>
                Sign up today and unlock exclusive member prices on all products.
              </p>
            </div>
            <button className="btn btn-lg" style={{ background: '#fff', color: '#6366f1', fontWeight: 800 }}
              onClick={() => navigate('/signup')}>
              Sign Up Free <FiArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
