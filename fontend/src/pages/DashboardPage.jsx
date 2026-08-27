import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { historyApi } from '../api/historyApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import SeverityBadge from '../components/prediction/SeverityBadge';
import { formatDate } from '../utils/formatters';

export default function DashboardPage() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await historyApi.getHistory();
      setHistory(Array.isArray(res.data) ? res.data : res.data.screenings || []);
    } catch {
      setError('Failed to fetch dashboard metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  if (loading) return <LoadingSpinner message="Loading dashboard..." />;

  const totalScreenings = history.length;
  const referableCount = history.filter((item) => item.referable || item.grade >= 2).length;
  const recentScreening = history[0];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Welcome, {user?.name || 'Clinician'}</h1>
          <p style={{ color: 'var(--slate)', fontSize: '0.85rem' }}>Diabetic Retinopathy Field Screening Hub</p>
        </div>
        <Link to="/screening" className="btn btn-primary">+ Start New Screening</Link>
      </div>

      <ErrorMessage message={error} onRetry={loadData} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card">
          <p style={{ fontSize: '0.8rem', color: 'var(--slate)', fontWeight: 600 }}>Total Screenings</p>
          <p style={{ fontSize: '2rem', fontWeight: 800 }}>{totalScreenings}</p>
        </div>
        <div className="card">
          <p style={{ fontSize: '0.8rem', color: 'var(--slate)', fontWeight: 600 }}>Referable DR (Grade ≥ 2)</p>
          <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--danger)' }}>{referableCount}</p>
        </div>
        <div className="card">
          <p style={{ fontSize: '0.8rem', color: 'var(--slate)', fontWeight: 600 }}>Non-Referable (Grade 0-1)</p>
          <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success)' }}>{totalScreenings - referableCount}</p>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>Most Recent Screening</h3>
        {recentScreening ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: '#f8fafc', borderRadius: 'var(--radius)' }}>
            <div>
              <p style={{ fontWeight: 600 }}>{formatDate(recentScreening.createdAt)}</p>
              <div style={{ marginTop: '0.25rem' }}>
                <SeverityBadge grade={recentScreening.grade} diagnosis={recentScreening.diagnosis} />
              </div>
            </div>
            <Link to="/history" className="btn btn-outline" style={{ fontSize: '0.85rem' }}>View Details</Link>
          </div>
        ) : (
          <p style={{ color: 'var(--slate)', fontSize: '0.85rem' }}>No screening records found.</p>
        )}
      </div>
    </div>
  );
}