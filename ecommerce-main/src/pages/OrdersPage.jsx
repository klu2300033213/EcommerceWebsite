import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyOrders } from '../services/orderService';
import { getProductImageUrl } from '../services/productService';
import { FiPackage, FiClock, FiCheck, FiTruck, FiX } from 'react-icons/fi';

const STATUS_CONFIG = {
  PENDING: { label: 'Pending', color: '#fbbf24', icon: <FiClock size={14} />, badge: 'badge-warning' },
  CONFIRMED: { label: 'Confirmed', color: 'var(--primary-light)', icon: <FiCheck size={14} />, badge: 'badge-primary' },
  SHIPPED: { label: 'Shipped', color: '#38bdf8', icon: <FiTruck size={14} />, badge: 'badge-info' },
  DELIVERED: { label: 'Delivered', color: '#34d399', icon: <FiCheck size={14} />, badge: 'badge-success' },
  CANCELLED: { label: 'Cancelled', color: 'var(--error)', icon: <FiX size={14} />, badge: 'badge-error' },
};

export default function OrdersPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders().then(setOrders).finally(() => setLoading(false));
  }, []);

  const formatDate = (dt) => new Date(dt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });
  const formatPrice = (p) => `₹${Number(p).toLocaleString('en-IN')}`;

  if (loading) return (
    <div className="loading-spinner" style={{ paddingTop: 100 }}>
      <div className="spinner" /><span>Loading orders...</span>
    </div>
  );

  return (
    <div className="section container">
      <h1 className="section-title gradient-text mb-8">My Orders</h1>
      <p className="section-subtitle mb-32">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon"><FiPackage size={64} /></div>
          <div className="empty-state__title">No orders yet</div>
          <div className="empty-state__desc">Your orders will appear here once you make a purchase.</div>
          <button className="btn btn-primary mt-16" onClick={() => navigate('/products')}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {orders.map((order) => {
            const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;
            return (
              <div key={order.id} className="order-card animate-in">
                <div className="order-card__header">
                  <div>
                    <div className="order-card__id">Order #{order.id}</div>
                    <div className="order-card__date">{formatDate(order.createdAt)}</div>
                  </div>
                  <span className={`badge ${status.badge}`} style={{ display: 'flex', gap: 5 }}>
                    {status.icon} {status.label}
                  </span>
                </div>

                <div className="order-card__items">
                  {order.items?.map((item) => (
                    <div key={item.id} className="order-card__item">
                      <img
                        src={getProductImageUrl(item.product?.imageUrl)}
                        alt={item.product?.name}
                        className="order-card__item-img"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=100'; }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>{item.product?.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          Qty: {item.quantity} × {formatPrice(item.unitPrice)}
                        </div>
                      </div>
                      <div style={{ fontWeight: 800 }}>{formatPrice(item.quantity * item.unitPrice)}</div>
                    </div>
                  ))}
                </div>

                <div className="order-card__footer">
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 2 }}>Shipping to</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: 300 }}>
                      {order.shippingAddress?.split('\n')[0]}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 2 }}>Total</div>
                    <div className="order-card__total gradient-text">{formatPrice(order.totalAmount)}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
