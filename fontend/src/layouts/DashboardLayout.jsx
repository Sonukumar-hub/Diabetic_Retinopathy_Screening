import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function DashboardLayout() {
  const location = useLocation();

  const navItems = [
    { label: 'Overview', path: '/dashboard' },
    { label: 'New Screening', path: '/screening' },
    { label: 'History & Reports', path: '/history' },
    { label: 'Profile', path: '/profile' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="container" style={{ flex: 1, padding: '2rem 1.5rem', display: 'flex', gap: '2rem' }}>
        <aside style={{ width: '220px', flexShrink: 0 }}>
          <div className="card" style={{ padding: '0.5rem' }}>
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    display: 'block',
                    padding: '0.65rem 1rem',
                    borderRadius: 'var(--radius)',
                    fontWeight: active ? 700 : 500,
                    color: active ? 'var(--primary)' : 'var(--slate)',
                    backgroundColor: active ? 'var(--primary-light)' : 'transparent',
                    marginBottom: '0.25rem',
                    fontSize: '0.9rem',
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </aside>
        <section style={{ flex: 1, minWidth: 0 }}>
          <Outlet />
        </section>
      </div>
      <Footer />
    </div>
  );
}