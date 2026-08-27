import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import SeverityBadge from '../components/prediction/SeverityBadge';
import ConfidenceBar from '../components/prediction/ConfidenceBar';
import ReferableAlert from '../components/prediction/ReferableAlert';
import RecommendationCard from '../components/prediction/RecommendationCard';
import ImageComparison from '../components/explanation/ImageComparison';
import { formatDate } from '../utils/formatters';

export default function ResultPage() {
  const location = useLocation();
  const result = location.state?.result;

  if (!result) {
    return <Navigate to="/screening" replace />;
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Screening Assessment Result</h1>
          <p style={{ color: 'var(--slate)', fontSize: '0.85rem' }}>
            Analyzed: {formatDate(result.createdAt || new Date().toISOString())}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => window.print()} className="btn btn-outline">
            Print Report
          </button>
          <Link to="/screening" className="btn btn-primary">
            New Screening
          </Link>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--slate)', textTransform: 'uppercase', fontWeight: 600 }}>
              Diagnostic Grade
            </span>
            <div style={{ marginTop: '0.25rem' }}>
              <SeverityBadge grade={result.grade} diagnosis={result.diagnosis} />
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--slate)', textTransform: 'uppercase', fontWeight: 600 }}>
              Record ID
            </span>
            <p style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{result.id || 'N/A'}</p>
          </div>
        </div>

        <ReferableAlert referable={result.referable} />
        <ConfidenceBar confidence={result.confidence} />
        <RecommendationCard recommendation={result.recommendation} />
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.25rem' }}>
          Grad-CAM Interpretability
        </h3>
        <p style={{ color: 'var(--slate)', fontSize: '0.85rem' }}>
          Attention map indicating retinal regions heavily influencing model predictions.
        </p>
        <ImageComparison originalUrl={result.imageUrl} gradcamUrl={result.gradcamUrl} />
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <Link to="/history" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
          ← View All Screening Records
        </Link>
      </div>
    </div>
  );
}