export function validateMLResponse(data) {
  if (!data || typeof data !== 'object') throw new Error('Invalid ML response format.');
  if (typeof data.grade !== 'number' || data.grade < 0 || data.grade > 4) {
    throw new Error(`Invalid grade received: ${data.grade}`);
  }
  if (typeof data.confidence !== 'number') throw new Error('Invalid confidence received.');
}