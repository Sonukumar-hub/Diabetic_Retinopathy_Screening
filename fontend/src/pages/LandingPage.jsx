import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div>
      <div style={{ textAlign: 'center', padding: '3.5rem 1rem', maxWidth: '800px', margin: '0 auto' }}>
        <span style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', fontWeight: 600, padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.85rem' }}>
          SIH 26038 • Explainable AI for Rural Ophthalmology
        </span>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '1rem', lineHeight: '1.2' }}>
          AI-Assisted Diabetic Retinopathy Screening
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--slate)', marginTop: '1rem', lineHeight: '1.6' }}>
          Rapid preliminary triage of fundus photographs using <strong>EfficientNetV2-S</strong> with visual Grad-CAM interpretability to support healthcare workers in rural clinics.
        </p>
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/screening" className="btn btn-primary" style={{ padding: '0.75rem 1.75rem' }}>Start Screening</Link>
          <Link to="/login" className="btn btn-outline" style={{ padding: '0.75rem 1.75rem' }}>Clinician Portal</Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="card">
          <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>👁️</div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Rural Triage Solution</h3>
          <p style={{ color: 'var(--slate)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Built for rural Primary Health Centres (PHCs) to identify sight-threatening retinopathy in under 30 seconds.
          </p>
        </div>
        <div className="card">
          <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>⚡</div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>EfficientNetV2-S Pipeline</h3>
          <p style={{ color: 'var(--slate)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Standard 512×512 validation pipeline classifying International Clinical DR Grades (0–4) with confidence metrics.
          </p>
        </div>
        <div className="card">
          <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>🗺️</div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Explainable Grad-CAM</h3>
          <p style={{ color: 'var(--slate)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Visual heatmaps highlight lesions (microaneurysms, hemorrhages, hard exudates) to provide transparency to medical staff.
          </p>
        </div>
      </div>
    </div>
  );
}