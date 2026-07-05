import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getProductImageUrl } from '../services/productService';
import { FiX, FiShoppingCart, FiTrash2, FiMinus, FiPlus, FiArrowRight } from 'react-icons/fi';

export default function CartSidebar() {
  const { cartItems, cartTotal, cartCount, isCartOpen, setIsCartOpen, updateItem, removeItem } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const formatPrice = (p) => `₹${p.toLocaleString('en-IN')}`;

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />
      <div className="cart-sidebar">
        {/* Header */}
        <div className="cart-sidebar__header">
          <div className="cart-sidebar__title">
            <FiShoppingCart size={20} className="text-primary-color" />
            Shopping Cart
            {cartCount > 0 && (
              <span className="badge badge-primary">{cartCount}</span>
            )}
          </div>
          <button className="btn btn-ghost btn-icon" onClick={() => setIsCartOpen(false)}>
            <FiX size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="cart-sidebar__body">
          {cartItems.length === 0 ? (
            <div className="cart-sidebar__empty">
              <div className="cart-sidebar__empty-icon">🛒</div>
              <p style={{ fontWeight: 700, fontSize: '1rem' }}>Your cart is empty</p>
              <p style={{ fontSize: '0.875rem' }}>Add some products to get started!</p>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => { navigate('/products'); setIsCartOpen(false); }}
              >
                Browse Products
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={getProductImageUrl(item.product.imageUrl)}
                  alt={item.product.name}
                  className="cart-item__image"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=200'; }}
                />
                <div className="cart-item__details">
                  <div className="cart-item__name">{item.product.name}</div>
                  <div className="cart-item__brand">{item.product.brand}</div>
                  <div className="cart-item__price">{formatPrice(item.product.price)}</div>
                  <div className="cart-item__qty">
                    <button className="qty-btn" onClick={() => updateItem(item.id, item.quantity - 1)}>
                      <FiMinus size={12} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateItem(item.id, item.quantity + 1)}>
                      <FiPlus size={12} />
                    </button>
                  </div>
                </div>
                <button className="cart-item__remove" onClick={() => removeItem(item.id)}>
                  <FiTrash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="cart-sidebar__footer">
            <div className="cart-sidebar__total">
              <span className="cart-sidebar__total-label">Total</span>
              <span className="cart-sidebar__total-value gradient-text">
                {formatPrice(cartTotal)}
              </span>
            </div>
            <button
              className="btn btn-primary w-full btn-lg"
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
            >
              Checkout <FiArrowRight size={17} />
            </button>
            <button
              className="btn btn-ghost w-full"
              onClick={() => { setIsCartOpen(false); navigate('/products'); }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
