import React from 'react';

export default function ImagePreview({ file, previewUrl, onRemove, disabled }) {
  if (!previewUrl) return null;
  return (
    <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '240px', height: '240px', borderRadius: 'var(--radius)', overflow: 'hidden', border: '2px solid var(--border)' }}>
        <img src={previewUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ marginTop: '0.75rem', textAlign: 'center' }}>
        <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{file?.name}</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--slate)' }}>{(file?.size / (1024 * 1024)).toFixed(2)} MB</p>
      </div>
      <button type="button" onClick={onRemove} disabled={disabled} className="btn btn-outline" style={{ marginTop: '0.5rem', color: 'var(--danger)', borderColor: '#fecaca', fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}>
        Remove Image
      </button>
    </div>
  );
}