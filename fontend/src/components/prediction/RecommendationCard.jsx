import React from 'react';

export default function RecommendationCard({ recommendation }) {
  return (
    <div className="card" style={{ background: '#f8fafc', marginTop: '1rem' }}>
      <h4 style={{ fontSize: '0.8rem', color: 'var(--slate)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Clinical Recommendation</h4>
      <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--dark)', marginTop: '0.25rem' }}>
        {recommendation || 'Maintain routine screening protocol.'}
      </p>
    </div>
  );
}