import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiCalendar, FiShield, FiPackage, FiSettings } from 'react-icons/fi';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const formatDate = (dt) => dt ? new Date(dt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric'
  }) : 'N/A';

  const initials = ((user?.firstName?.[0] || '') + (user?.lastName?.[0] || '')) || user?.username?.[0]?.toUpperCase() || '?';

  return (
    <div className="section container" style={{ maxWidth: 700 }}>
      <h1 className="section-title gradient-text mb-32">My Profile</h1>

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">{initials}</div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 900 }}>
            {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.username}
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>@{user?.username}</p>
          <span className={`badge ${user?.role === 'ADMIN' ? 'badge-warning' : 'badge-primary'} mt-8`} style={{ display: 'inline-flex', marginTop: 10 }}>
            <FiShield size={12} /> {user?.role}
          </span>
        </div>
      </div>

      {/* Details Card */}
      <div className="glass" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
        <h3 style={{ fontWeight: 800, marginBottom: 4 }}>Account Details</h3>
        {[
          { icon: <FiUser size={16} />, label: 'Username', value: user?.username },
          { icon: <FiMail size={16} />, label: 'Email', value: user?.email },
          { icon: <FiShield size={16} />, label: 'Role', value: user?.role },
        ].map((row, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 16, borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ color: 'var(--primary-light)', width: 32, display: 'flex', justifyContent: 'center' }}>{row.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700, marginBottom: 2 }}>{row.label}</div>
              <div style={{ fontWeight: 600 }}>{row.value || '—'}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button className="btn btn-outline" style={{ justifyContent: 'flex-start', gap: 12 }} onClick={() => navigate('/orders')}>
          <FiPackage size={16} /> View My Orders
        </button>
        {user?.role === 'ADMIN' && (
          <button className="btn btn-outline" style={{ justifyContent: 'flex-start', gap: 12, borderColor: '#fbbf24', color: '#fbbf24' }} onClick={() => navigate('/admin')}>
            <FiSettings size={16} /> Admin Panel
          </button>
        )}
        <button className="btn btn-danger" style={{ justifyContent: 'flex-start', gap: 12 }} onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
}
