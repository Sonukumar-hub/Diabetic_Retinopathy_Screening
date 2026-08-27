import React from 'react';
import SeverityBadge from './SeverityBadge';
import ConfidenceBar from './ConfidenceBar';
import ReferableAlert from './ReferableAlert';
import RecommendationCard from './RecommendationCard';
import { formatDate } from '../../utils/formatters';

export default function PredictionCard({ result }) {
  if (!result) return null;
  return (
    <div className="card" style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--slate)', textTransform: 'uppercase', fontWeight: 600 }}>Diagnostic Grade</span>
          <div style={{ marginTop: '0.25rem' }}>
            <SeverityBadge grade={result.grade} diagnosis={result.diagnosis} />
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--slate)', textTransform: 'uppercase', fontWeight: 600 }}>Date</span>
          <p style={{ fontSize: '0.85rem', fontWeight: 500 }}>{formatDate(result.createdAt || new Date().toISOString())}</p>
        </div>
      </div>
      <ReferableAlert referable={result.referable} />
      <ConfidenceBar confidence={result.confidence} />
      <RecommendationCard recommendation={result.recommendation} />
    </div>
  );
}