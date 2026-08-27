import React, { useState, useRef } from 'react';
import { MAX_FILE_SIZE_MB, ALLOWED_FILE_TYPES } from '../../utils/constants';

export default function ImageUploader({ onFileSelect, disabled }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [validationError, setValidationError] = useState('');
  const fileInputRef = useRef(null);

  const validateAndPass = (file) => {
    setValidationError('');
    if (!file) return;
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setValidationError('Invalid file format. Please upload JPG, JPEG, or PNG.');
      return;
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setValidationError(`File size exceeds limit (${MAX_FILE_SIZE_MB}MB).`);
      return;
    }
    onFileSelect(file);
  };

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          if (!disabled && e.dataTransfer.files?.[0]) validateAndPass(e.dataTransfer.files[0]);
        }}
        onClick={() => !disabled && fileInputRef.current.click()}
        style={{
          border: `2px dashed ${isDragOver ? 'var(--primary)' : 'var(--border)'}`,
          backgroundColor: isDragOver ? 'var(--primary-light)' : '#ffffff',
          borderRadius: 'var(--radius)',
          padding: '2.5rem 1.5rem',
          textAlign: 'center',
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => validateAndPass(e.target.files[0])}
          accept="image/jpeg,image/png,image/jpg"
          style={{ display: 'none' }}
          disabled={disabled}
        />
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📷</div>
        <p style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--dark)' }}>Click or Drag & Drop Retinal Image</p>
        <p style={{ fontSize: '0.8rem', color: 'var(--slate)', marginTop: '0.25rem' }}>JPG, JPEG or PNG (Max {MAX_FILE_SIZE_MB}MB)</p>
      </div>
      {validationError && <p style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: 500 }}>{validationError}</p>}
    </div>
  );
}