import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getProductImageUrl } from '../services/productService';
import { FiShoppingCart, FiEye, FiStar } from 'react-icons/fi';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const formatPrice = (p) => `₹${Number(p).toLocaleString('en-IN')}`;

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      await addItem(product.id);
      toast(`${product.name} added to cart!`, 'success');
    } catch (err) {
      toast(err?.response?.data?.error || 'Failed to add to cart', 'error');
    }
  };

  const renderStars = (rating) => {
    const r = Math.round(rating * 2) / 2;
    return '★'.repeat(Math.floor(r)) + (r % 1 ? '½' : '') + '☆'.repeat(5 - Math.ceil(r));
  };

  return (
    <div className="product-card animate-in" onClick={() => navigate(`/products/${product.id}`)}>
      {/* Image */}
      <div className="product-card__image-wrap">
        <img
          src={getProductImageUrl(product.imageUrl)}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400'; }}
        />

        {/* Badges */}
        <div className="product-card__badge">
          {discount > 0 && (
            <span className="badge badge-success">-{discount}%</span>
          )}
          {product.featured && !discount && (
            <span className="badge badge-primary">⭐ Featured</span>
          )}
          {product.stock === 0 && (
            <span className="badge badge-error">Out of Stock</span>
          )}
        </div>

        {/* Quick actions */}
        <div className="product-card__actions">
          <button
            className="product-card__action-btn"
            onClick={(e) => { e.stopPropagation(); navigate(`/products/${product.id}`); }}
            title="View Details"
          >
            <FiEye size={15} />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="product-card__body">
        <div className="product-card__category">{product.category}</div>
        <div className="product-card__name">{product.name}</div>
        {product.brand && <div className="product-card__brand">{product.brand}</div>}
        {product.rating > 0 && (
          <div className="product-card__rating">
            <span className="stars" style={{ color: '#fbbf24', fontSize: '0.85rem' }}>
              {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
            </span>
            <span className="rating-count">({product.reviewCount || 0})</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="product-card__footer">
        <div className="product-card__price-wrap">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="product-card__original-price">{formatPrice(product.originalPrice)}</span>
          )}
          {discount > 0 && (
            <span className="product-card__discount">Save {discount}%</span>
          )}
        </div>
        <button
          className="product-card__add-btn"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <FiShoppingCart size={14} />
          {product.stock === 0 ? 'Sold Out' : 'Add'}
        </button>
      </div>
    </div>
  );
}
