import { useState, useEffect } from 'react';
import { getAllProducts } from '../services/productService';
import { adminCreateProduct, adminDeleteProduct } from '../services/adminService';
import { getProductImageUrl } from '../services/productService';
import { useToast } from '../context/ToastContext';
import { FiPlus, FiTrash2, FiEdit, FiX, FiPackage } from 'react-icons/fi';

const EMPTY_FORM = { name: '', description: '', category: 'laptops', brand: '', price: '', originalPrice: '', stock: '', featured: false };

export default function AdminPage() {
  const { toast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState('');

  const loadProducts = () => {
    setLoading(true);
    getAllProducts().then(setProducts).finally(() => setLoading(false));
  };
  useEffect(() => { loadProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (imageFile) fd.append('file', imageFile);
      await adminCreateProduct(fd);
      toast('Product created!', 'success');
      setShowModal(false);
      setForm(EMPTY_FORM);
      setImageFile(null);
      loadProducts();
    } catch (err) {
      toast(err?.response?.data?.error || 'Failed to create product', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await adminDeleteProduct(id);
      toast('Product deleted', 'success');
      loadProducts();
    } catch {
      toast('Failed to delete product', 'error');
    }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    (p.brand || '').toLowerCase().includes(search.toLowerCase())
  );
  const formatPrice = (p) => `₹${Number(p).toLocaleString('en-IN')}`;

  return (
    <div className="section container">
      <div className="flex justify-between items-center mb-32" style={{ flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 className="section-title gradient-text">Admin Panel</h1>
          <p className="section-subtitle">Manage products and inventory</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus size={16} /> Add Product
        </button>
      </div>

      {/* Search */}
      <input
        className="form-input mb-24"
        style={{ maxWidth: 360 }}
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : (
        <div className="glass" style={{ overflow: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={getProductImageUrl(p.imageUrl)} alt={p.name}
                        style={{ width: 36, height: 36, borderRadius: 6, objectFit: 'cover', flexShrink: 0 }}
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=80'; }} />
                      <span style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
                    </div>
                  </td>
                  <td><span className="badge badge-primary">{p.category}</span></td>
                  <td>{p.brand || '—'}</td>
                  <td>{formatPrice(p.price)}</td>
                  <td>
                    <span className={`badge ${p.stock > 0 ? 'badge-success' : 'badge-error'}`}>{p.stock}</span>
                  </td>
                  <td>{p.featured ? '⭐' : '—'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(p.id, p.name)}>
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state" style={{ padding: 40 }}>
              <div className="empty-state__icon"><FiPackage /></div>
              <div className="empty-state__title">No products found</div>
            </div>
          )}
        </div>
      )}

      {/* Add Product Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="modal">
            <div className="modal__header">
              <h2 className="modal__title">Add New Product</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setShowModal(false)}><FiX size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. MacBook Pro 14" />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Product description..." style={{ resize: 'vertical' }} />
              </div>
              <div className="flex gap-12">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Category *</label>
                  <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {['laptops','mobiles','computers','pendrives'].map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Brand</label>
                  <input className="form-input" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="e.g. Apple" />
                </div>
              </div>
              <div className="flex gap-12">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Price (₹) *</label>
                  <input className="form-input" type="number" required min={0} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="99999" />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Original Price (₹)</label>
                  <input className="form-input" type="number" min={0} value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} placeholder="for discount" />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Stock *</label>
                  <input className="form-input" type="number" required min={0} value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="10" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Product Image</label>
                <input type="file" accept="image/*" className="form-input" style={{ padding: '10px 14px' }}
                  onChange={(e) => setImageFile(e.target.files[0])} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <input type="checkbox" id="featured" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  style={{ width: 16, height: 16, accentColor: 'var(--primary)' }} />
                <label htmlFor="featured" style={{ cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem' }}>Mark as Featured product</label>
              </div>
              <div className="flex gap-12 mt-8">
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }} disabled={submitting}>
                  {submitting ? 'Creating...' : <><FiPlus size={15} /> Create Product</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
