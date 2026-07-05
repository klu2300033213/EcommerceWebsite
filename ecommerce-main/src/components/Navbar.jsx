import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiSearch, FiShoppingCart, FiUser, FiLogOut, FiPackage, FiSettings, FiHome } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

export default function Navbar() {
  const { isAuthenticated, user, isAdmin, logout } = useAuth();
  const { cartCount, setIsCartOpen } = useCart();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'All Products' },
    { to: '/products?category=laptops', label: 'Laptops' },
    { to: '/products?category=mobiles', label: 'Mobiles' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        {/* Logo */}
        <div className="navbar__logo" onClick={() => navigate('/')}>
          <div className="navbar__logo-icon">
            <HiSparkles color="#fff" />
          </div>
          <span className="gradient-text">NexStore</span>
        </div>

        {/* Search */}
        <form className="navbar__search" onSubmit={handleSearch}>
          <FiSearch size={15} className="navbar__search-icon" />
          <input
            className="navbar__search-input"
            placeholder="Search products, brands..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        {/* Nav Links */}
        <div className="navbar__nav">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__link ${location.pathname === link.to ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="navbar__actions">
          {/* Cart */}
          <button
            className="navbar__cart-btn"
            onClick={() => {
              if (!isAuthenticated) navigate('/login');
              else setIsCartOpen(true);
            }}
            title="Cart"
          >
            <FiShoppingCart size={18} />
            {isAuthenticated && <span>Cart</span>}
            {cartCount > 0 && (
              <span className="navbar__cart-count">{cartCount}</span>
            )}
          </button>

          {/* Auth */}
          {isAuthenticated ? (
            <div style={{ position: 'relative' }} ref={dropdownRef}>
              <button
                className="navbar__user-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <FiUser size={16} />
                <span>{user?.firstName || user?.username}</span>
              </button>
              {dropdownOpen && (
                <div className="navbar__dropdown">
                  <div style={{ padding: '8px 12px 4px', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>
                    {user?.email}
                  </div>
                  <div className="navbar__dropdown-divider" />
                  <button className="navbar__dropdown-item" onClick={() => { navigate('/orders'); setDropdownOpen(false); }}>
                    <FiPackage size={15} /> My Orders
                  </button>
                  <button className="navbar__dropdown-item" onClick={() => { navigate('/profile'); setDropdownOpen(false); }}>
                    <FiUser size={15} /> Profile
                  </button>
                  {isAdmin && (
                    <>
                      <div className="navbar__dropdown-divider" />
                      <button className="navbar__dropdown-item" onClick={() => { navigate('/admin'); setDropdownOpen(false); }}>
                        <FiSettings size={15} /> Admin Panel
                      </button>
                    </>
                  )}
                  <div className="navbar__dropdown-divider" />
                  <button className="navbar__dropdown-item" onClick={handleLogout} style={{ color: 'var(--error)' }}>
                    <FiLogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-8">
              <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
