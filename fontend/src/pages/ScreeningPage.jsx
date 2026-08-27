import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ImageUploader from '../components/upload/ImageUploader';
import ImagePreview from '../components/upload/ImagePreview';
import UploadGuidelines from '../components/upload/UploadGuidelines';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { usePrediction } from '../hooks/usePrediction';

export default function ScreeningPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const { executePrediction, loading, error, resetPrediction } = usePrediction();
  const navigate = useNavigate();

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemove = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl('');
    resetPrediction();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    try {
      const result = await executePrediction(selectedFile);
      navigate('/result', { state: { result } });
    } catch {
      // Handled via usePrediction hook
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>Fundus Screening Workspace</h1>
      <p style={{ color: 'var(--slate)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
        Automated classification and visual explanation for portable field fundus cameras.
      </p>

      <UploadGuidelines />

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <ErrorMessage message={error} />
        {loading ? (
          <div style={{ padding: '2rem 0' }}>
            <LoadingSpinner message="Analyzing fundus photograph with EfficientNetV2-S..." />
            <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--slate)', marginTop: '0.5rem' }}>
              Computing ICDR severity grade and generating Grad-CAM heatmaps.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {!previewUrl ? (
              <ImageUploader onFileSelect={handleFileSelect} disabled={loading} />
            ) : (
              <ImagePreview file={selectedFile} previewUrl={previewUrl} onRemove={handleRemove} disabled={loading} />
            )}

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
              {previewUrl && (
                <button type="submit" disabled={loading} className="btn btn-primary" style={{ minWidth: '160px' }}>
                  Analyze Retinal Image
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}