import React from 'react';

export default function ImageComparison({ originalUrl, gradcamUrl }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
      <div className="card" style={{ textAlign: 'center' }}>
        <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>Original Fundus Image</h4>
        <div style={{ width: '100%', height: '260px', borderRadius: 'var(--radius)', overflow: 'hidden', background: '#000' }}>
          <img src={originalUrl} alt="Original Fundus" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>
      </div>
      <div className="card" style={{ textAlign: 'center' }}>
        <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>Grad-CAM Saliency Map</h4>
        <div style={{ width: '100%', height: '260px', borderRadius: 'var(--radius)', overflow: 'hidden', background: '#000' }}>
          <img src={gradcamUrl} alt="Grad-CAM Overlay" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>
      </div>
    </div>
  );
}