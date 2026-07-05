import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { placeOrder } from '../services/orderService';
import { getProductImageUrl } from '../services/productService';
import { FiMapPin, FiArrowRight, FiCheck, FiShoppingBag } from 'react-icons/fi';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearAll } = useCart();
  const { toast } = useToast();
  const [form, setForm] = useState({
    fullName: '', phone: '', addressLine1: '', city: '', state: '', pincode: ''
  });
  const [loading, setLoading] = useState(false);
  const [placed, setPlaced] = useState(false);

  const formatPrice = (p) => `₹${Number(p).toLocaleString('en-IN')}`;

  const buildAddress = () =>
    `${form.fullName}, ${form.phone}\n${form.addressLine1}\n${form.city}, ${form.state} - ${form.pincode}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) { toast('Your cart is empty', 'error'); return; }
    setLoading(true);
    try {
      await placeOrder(buildAddress());
      await clearAll();
      setPlaced(true);
      toast('Order placed successfully! 🎉', 'success');
    } catch (err) {
      toast(err?.response?.data?.error || 'Failed to place order', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (placed) {
    return (
      <div className="section container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, paddingTop: 80 }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', border: '2px solid #10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <FiCheck size={36} color="#10b981" />
        </div>
        <h1 className="section-title gradient-text" style={{ textAlign: 'center' }}>Order Placed!</h1>
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: 420 }}>
          Your order has been placed successfully. We'll send you a confirmation soon.
        </p>
        <div className="flex gap-12">
          <button className="btn btn-primary" onClick={() => navigate('/orders')}>
            <FiShoppingBag size={16} /> View Orders
          </button>
          <button className="btn btn-outline" onClick={() => navigate('/products')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="section container">
      <h1 className="section-title gradient-text mb-32">Checkout</h1>

      <div className="checkout-grid">
        {/* Shipping Form */}
        <div className="checkout-form-card">
          <h2 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
            <FiMapPin color="var(--primary-light)" /> Shipping Address
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="flex gap-12">
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="John Doe" required
                  value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Phone</label>
                <input className="form-input" placeholder="10-digit number" required
                  value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Address Line 1</label>
              <input className="form-input" placeholder="House/Flat no., Street, Area" required
                value={form.addressLine1} onChange={(e) => setForm({ ...form, addressLine1: e.target.value })} />
            </div>
            <div className="flex gap-12">
              <div className="form-group" style={{ flex: 2 }}>
                <label className="form-label">City</label>
                <input className="form-input" placeholder="City" required
                  value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              </div>
              <div className="form-group" style={{ flex: 2 }}>
                <label className="form-label">State</label>
                <input className="form-input" placeholder="State" required
                  value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Pincode</label>
                <input className="form-input" placeholder="6-digit" required maxLength={6}
                  value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} />
              </div>
            </div>
            <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} />
            <div style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '14px 16px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              💳 <strong>Payment Method:</strong> Cash on Delivery (COD) — Payment collected at time of delivery.
            </div>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading || cartItems.length === 0}>
              {loading ? 'Placing Order...' : <>Place Order <FiArrowRight size={18} /></>}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="order-summary-card">
          <h2 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: 20 }}>Order Summary</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
            {cartItems.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <img src={getProductImageUrl(item.product.imageUrl)} alt={item.product.name}
                  style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover' }}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=100'; }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.product.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</div>
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.9rem', flexShrink: 0 }}>
                  {formatPrice(item.product.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ height: 1, background: 'var(--border)', margin: '16px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Subtotal</span>
            <span style={{ fontWeight: 700 }}>{formatPrice(cartTotal)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Shipping</span>
            <span style={{ fontWeight: 700, color: '#34d399' }}>
              {cartTotal >= 50000 ? 'FREE' : formatPrice(499)}
            </span>
          </div>
          <div style={{ height: 1, background: 'var(--border)', marginBottom: 16 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 800, fontSize: '1rem' }}>Total</span>
            <span className="gradient-text" style={{ fontWeight: 900, fontSize: '1.4rem' }}>
              {formatPrice(cartTotal + (cartTotal >= 50000 ? 0 : 499))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
