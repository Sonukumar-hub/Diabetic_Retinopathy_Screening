import React from 'react';

export default function Footer() {
  return (
    <footer style={{ background: '#ffffff', borderTop: '1px solid var(--border)', padding: '1.5rem 0', marginTop: 'auto' }}>
      <div className="container" style={{ textAlign: 'center', color: 'var(--slate)', fontSize: '0.85rem' }}>
        <p style={{ fontWeight: 600, color: 'var(--dark)' }}>RetinaScan AI — SIH 26038 Rural Screening Platform</p>
        <p style={{ marginTop: '0.35rem', color: '#be123c', fontWeight: 500 }}>
          ⚠️ Notice: AI-assisted screening tool for clinical prioritization, not a definitive diagnosis.
        </p>
      </div>
    </footer>
  );
}