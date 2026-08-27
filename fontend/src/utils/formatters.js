export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateString));
}

export function formatConfidence(confidence) {
  if (typeof confidence !== 'number') return '0.00%';
  return `${confidence.toFixed(2)}%`;
}