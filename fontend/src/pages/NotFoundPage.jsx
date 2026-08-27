import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--primary)' }}>404</h1>
      <p style={{ color: 'var(--slate)', marginBottom: '1.5rem' }}>Page not found.</p>
      <Link to="/" className="btn btn-primary">Return to Home</Link>
    </div>
  );
}