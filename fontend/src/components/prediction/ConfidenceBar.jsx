import React from 'react';
import { formatConfidence } from '../../utils/formatters';

export default function ConfidenceBar({ confidence }) {
  return (
    <div style={{ margin: '1rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
        <span style={{ color: 'var(--slate)', fontWeight: 500 }}>Classification Confidence</span>
        <span style={{ fontWeight: 700 }}>{formatConfidence(confidence)}</span>
      </div>
      <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ width: `${Math.min(Math.max(confidence || 0, 0), 100)}%`, height: '100%', backgroundColor: 'var(--primary)', borderRadius: '4px', transition: 'width 0.4s ease-in-out' }} />
      </div>
    </div>
  );
}