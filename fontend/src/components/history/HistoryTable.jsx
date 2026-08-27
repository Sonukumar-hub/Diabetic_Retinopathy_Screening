import React from 'react';
import SeverityBadge from '../prediction/SeverityBadge';
import { formatDate, formatConfidence } from '../../utils/formatters';

export default function HistoryTable({ records, onView, onDelete }) {
  return (
    <div className="card" style={{ padding: 0, overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
        <thead>
          <tr style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
            <th style={{ padding: '0.75rem 1rem', color: 'var(--slate)', fontWeight: 600 }}>Date</th>
            <th style={{ padding: '0.75rem 1rem', color: 'var(--slate)', fontWeight: 600 }}>Diagnosis</th>
            <th style={{ padding: '0.75rem 1rem', color: 'var(--slate)', fontWeight: 600 }}>Confidence</th>
            <th style={{ padding: '0.75rem 1rem', color: 'var(--slate)', fontWeight: 600 }}>Referable</th>
            <th style={{ padding: '0.75rem 1rem', color: 'var(--slate)', fontWeight: 600, textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((item) => {
            const recordId = item.id || item._id;
            return (
              <tr key={recordId} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem', whiteSpace: 'nowrap' }}>{formatDate(item.createdAt)}</td>
                <td style={{ padding: '0.75rem 1rem' }}>
                  <SeverityBadge grade={item.grade} diagnosis={item.diagnosis} />
                </td>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{formatConfidence(item.confidence)}</td>
                <td style={{ padding: '0.75rem 1rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', color: item.referable ? 'var(--danger)' : 'var(--success)' }}>
                    {item.referable ? 'YES' : 'NO'}
                  </span>
                </td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                  <button onClick={() => onView(item)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', marginRight: '0.5rem' }}>
                    View
                  </button>
                  <button onClick={() => onDelete(recordId)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', color: 'var(--danger)', borderColor: '#fecaca' }}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}