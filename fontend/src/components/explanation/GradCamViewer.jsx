import React, { useState } from 'react';

export default function GradCamViewer({ gradcamUrl, originalUrl }) {
  const [activeView, setActiveView] = useState('heatmap');

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <button type="button" onClick={() => setActiveView('heatmap')} className={`btn ${activeView === 'heatmap' ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}>
          Grad-CAM Saliency
        </button>
        <button type="button" onClick={() => setActiveView('original')} className={`btn ${activeView === 'original' ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}>
          Original Fundus
        </button>
      </div>
      <div style={{ width: '100%', maxWidth: '400px', height: '300px', margin: '0 auto', borderRadius: 'var(--radius)', overflow: 'hidden', backgroundColor: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={activeView === 'heatmap' ? gradcamUrl : originalUrl} alt="Retinal Visual" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
      </div>
    </div>
  );
}