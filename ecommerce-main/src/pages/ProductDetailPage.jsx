import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, getProductImageUrl } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { FiShoppingCart, FiArrowLeft, FiMinus, FiPlus, FiCheck } from 'react-icons/fi';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    getProductById(id)
      .then(setProduct)
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    setAdding(true);
    try {
      await addItem(product.id, quantity);
      toast(`${product.name} added to cart!`, 'success');
    } catch (err) {
      toast(err?.response?.data?.error || 'Failed to add to cart', 'error');
    } finally {
      setAdding(false);
    }
  };

  const formatPrice = (p) => `₹${Number(p).toLocaleString('en-IN')}`;
  const discount = product?.originalPrice && product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  if (loading) return (
    <div className="loading-spinner" style={{ paddingTop: 100 }}>
      <div className="spinner" /><span>Loading product...</span>
    </div>
  );

  if (!product) return null;

  return (
    <div className="section container">
      {/* Back button */}
      <button className="btn btn-ghost mb-24" onClick={() => navigate(-1)}>
        <FiArrowLeft size={16} /> Back
      </button>

      <div className="product-detail animate-in">
        {/* Image */}
        <div>
          <img
            src={getProductImageUrl(product.imageUrl)}
            alt={product.name}
            className="product-detail__image-main"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600'; }}
          />
        </div>

        {/* Details */}
        <div>
          <div className="product-detail__badge">
            <span className="badge badge-primary">{product.category}</span>
            {discount > 0 && <span className="badge badge-success ml-8" style={{ marginLeft: 8 }}>-{discount}% OFF</span>}
          </div>

          <h1 className="product-detail__name">{product.name}</h1>
          <div className="product-detail__brand">by {product.brand}</div>

          {/* Rating */}
          {product.rating > 0 && (
            <div className="product-detail__rating">
              <span style={{ color: '#fbbf24', fontSize: '1.1rem' }}>
                {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
              </span>
              <span style={{ fontWeight: 700 }}>{product.rating.toFixed(1)}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>({product.reviewCount} reviews)</span>
            </div>
          )}

          {/* Price */}
          <div className="product-detail__price-wrap">
            <div className="product-detail__price gradient-text">{formatPrice(product.price)}</div>
            {product.originalPrice && product.originalPrice > product.price && (
              <div className="flex items-center gap-12 mt-4">
                <span className="product-detail__original-price">{formatPrice(product.originalPrice)}</span>
                <span className="product-detail__discount">You save {formatPrice(product.originalPrice - product.price)}</span>
              </div>
            )}
          </div>

          {/* Description */}
          {product.description && (
            <p className="product-detail__desc">{product.description}</p>
          )}

          {/* Stock */}
          <div className="product-detail__stock">
            <div className="product-detail__stock-dot" style={{ background: product.stock > 0 ? '#10b981' : '#ef4444' }} />
            <span style={{ fontWeight: 600, color: product.stock > 0 ? '#34d399' : 'var(--error)' }}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
            </span>
          </div>

          {/* Quantity */}
          {product.stock > 0 && (
            <div className="flex items-center gap-16 mb-24">
              <span style={{ fontWeight: 700, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>QTY</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '6px 12px' }}>
                <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <FiMinus size={13} />
                </button>
                <span style={{ fontWeight: 800, fontSize: '1rem', minWidth: 28, textAlign: 'center' }}>{quantity}</span>
                <button className="qty-btn" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>
                  <FiPlus size={13} />
                </button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="product-detail__actions">
            <button
              className="btn btn-primary btn-lg"
              style={{ flex: 1 }}
              onClick={handleAddToCart}
              disabled={product.stock === 0 || adding}
            >
              {adding ? '...' : <><FiShoppingCart size={18} /> Add to Cart</>}
            </button>
            <button
              className="btn btn-outline btn-lg"
              onClick={() => { handleAddToCart().then(() => navigate('/checkout')); }}
              disabled={product.stock === 0}
            >
              Buy Now
            </button>
          </div>

          {/* Delivery info */}
          <div className="mt-24 glass" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['🚚 Free Delivery on orders above ₹50,000', '🔄 7-day hassle-free returns', '✅ 2-year manufacturer warranty'].map((text, i) => (
              <div key={i} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
