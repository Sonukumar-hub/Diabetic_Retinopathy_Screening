import React from 'react';

export default function ReferableAlert({ referable }) {
  const isReferable = Boolean(referable);
  return (
    <div style={{ padding: '0.85rem 1rem', borderRadius: 'var(--radius)', backgroundColor: isReferable ? 'var(--danger-light)' : 'var(--success-light)', border: `1px solid ${isReferable ? '#fca5a5' : '#86efac'}`, display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1rem 0' }}>
      <span style={{ fontSize: '1.25rem' }}>{isReferable ? '🚨' : '✅'}</span>
      <div>
        <p style={{ fontWeight: 700, color: isReferable ? 'var(--danger)' : 'var(--success)', fontSize: '0.95rem' }}>
          {isReferable ? 'Referable Diabetic Retinopathy (Grade ≥ 2)' : 'Non-Referable Retinopathy (Grade 0–1)'}
        </p>
        <p style={{ fontSize: '0.85rem', color: 'var(--slate)' }}>
          {isReferable ? 'Lesions detected requiring hospital or ophthalmologist referral.' : 'No immediate vision-threatening lesions detected.'}
        </p>
      </div>
    </div>
  );
}