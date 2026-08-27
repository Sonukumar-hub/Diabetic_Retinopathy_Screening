import React, { useEffect, useState } from 'react';
import { historyApi } from '../api/historyApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import HistoryTable from '../components/history/HistoryTable';
import { useNavigate } from 'react-router-dom';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchRecords = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await historyApi.getHistory();
      setHistory(Array.isArray(res.data) ? res.data : res.data.screenings || []);
    } catch {
      setError('Unable to fetch screening history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleView = (item) => navigate('/result', { state: { result: item } });

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this screening record?')) return;
    try {
      await historyApi.deleteHistoryById(id);
      setHistory((prev) => prev.filter((item) => item.id !== id && item._id !== id));
    } catch {
      alert('Failed to delete record.');
    }
  };

  if (loading) return <LoadingSpinner message="Fetching history records..." />;

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>Screening History</h1>
      <p style={{ color: 'var(--slate)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
        Audit trail of previous assessments.
      </p>

      <ErrorMessage message={error} onRetry={fetchRecords} />

      {history.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <p style={{ color: 'var(--slate)' }}>No screening records found.</p>
        </div>
      ) : (
        <HistoryTable records={history} onView={handleView} onDelete={handleDelete} />
      )}
    </div>
  );
}