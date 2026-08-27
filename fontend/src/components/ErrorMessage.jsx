import React from 'react';

export default function ErrorMessage({ message, onRetry }) {
  if (!message) return null;
  return (
    <div style={{ backgroundColor: 'var(--danger-light)', border: '1px solid #fca5a5', color: 'var(--danger)', padding: '0.85rem 1rem', borderRadius: 'var(--radius)', margin: '1rem 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.9rem' }}>
      <div><span>⚠️ </span><span>{message}</span></div>
      {onRetry && <button className="btn btn-outline" style={{ borderColor: 'var(--danger)', color: 'var(--danger)', padding: '0.25rem 0.5rem', fontSize: '0.8rem' }} onClick={onRetry}>Retry</button>}
    </div>
  );
}