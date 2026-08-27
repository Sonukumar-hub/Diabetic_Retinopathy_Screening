import React from 'react';
import SeverityBadge from '../prediction/SeverityBadge';
import { formatDate, formatConfidence } from '../../utils/formatters';

export default function HistoryCard({ item, onView, onDelete }) {
  const recordId = item.id || item._id;
  return (
    <div className="card" style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--slate)' }}>{formatDate(item.createdAt)}</span>
        <SeverityBadge grade={item.grade} diagnosis={item.diagnosis} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.85rem' }}>
        <span>Confidence: <strong>{formatConfidence(item.confidence)}</strong></span>
        <span>Referable: <strong style={{ color: item.referable ? 'var(--danger)' : 'var(--success)' }}>{item.referable ? 'YES' : 'NO'}</strong></span>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
        <button onClick={() => onView(item)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>View</button>
        <button onClick={() => onDelete(recordId)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', color: 'var(--danger)', borderColor: '#fecaca' }}>Delete</button>
      </div>
    </div>
  );
}