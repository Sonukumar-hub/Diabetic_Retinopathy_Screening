import React from 'react';

export default function SeverityBadge({ grade, diagnosis }) {
  const configs = {
    0: { bg: 'var(--success-light)', color: 'var(--success)' },
    1: { bg: '#e0f2fe', color: '#0369a1' },
    2: { bg: 'var(--warning-light)', color: 'var(--warning)' },
    3: { bg: '#ffedd5', color: '#c2410c' },
    4: { bg: 'var(--danger-light)', color: 'var(--danger)' },
  };

  const styleConfig = configs[grade] || { bg: '#f1f5f9', color: 'var(--slate)' };

  return (
    <span style={{ display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: 700, backgroundColor: styleConfig.bg, color: styleConfig.color }}>
      Grade {grade}: {diagnosis}
    </span>
  );
}