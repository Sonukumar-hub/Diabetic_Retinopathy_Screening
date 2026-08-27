import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header style={{ background: '#ffffff', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '60px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.15rem', color: 'var(--primary)' }}>
          <span>👁️</span>
          <span>RetinaScan AI (SIH 26038)</span>
        </Link>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" style={{ fontWeight: 500, color: 'var(--slate)', fontSize: '0.9rem' }}>Dashboard</Link>
              <Link to="/screening" style={{ fontWeight: 500, color: 'var(--slate)', fontSize: '0.9rem' }}>Screening</Link>
              <Link to="/history" style={{ fontWeight: 500, color: 'var(--slate)', fontSize: '0.9rem' }}>History</Link>
              <Link to="/profile" style={{ fontWeight: 500, color: 'var(--slate)', fontSize: '0.9rem' }}>{user?.name || 'Profile'}</Link>
              <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ fontWeight: 500, color: 'var(--slate)', fontSize: '0.9rem' }}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}>Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}