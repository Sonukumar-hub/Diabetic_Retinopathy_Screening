import React from 'react';

export default function UploadGuidelines() {
  return (
    <div className="card" style={{ background: '#f8fafc', borderLeft: '4px solid var(--primary)' }}>
      <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.5rem' }}>Fundus Capture Guidelines (SIH 26038)</h3>
      <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--slate)', lineHeight: '1.6' }}>
        <li>Supports non-mydriatic portable field fundus cameras (JPG, JPEG, PNG).</li>
        <li>Ensure illumination is sufficient with visible optic disc and macula.</li>
        <li>Model inputs are evaluated on an EfficientNetV2-S 512×512 validation pipeline.</li>
      </ul>
    </div>
  );
}