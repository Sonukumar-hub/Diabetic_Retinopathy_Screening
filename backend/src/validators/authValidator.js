export function validateRegisterInput(data = {}) {
  const errors = [];
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  const password = typeof data.password === 'string' ? data.password : '';

  if (!name || name.length < 2) {
    errors.push('Full name must be at least 2 characters long.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('A valid email address is required.');
  }

  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters long.');
  }

  return errors;
}

export function validateLoginInput(data = {}) {
  const errors = [];
  if (!data.email) errors.push('Email is required.');
  if (!data.password) errors.push('Password is required.');
  return errors;
}