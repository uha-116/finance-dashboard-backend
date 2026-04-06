// utils/validators.js

function isValidEmail(email) {
  email = email.trim().toLowerCase();
  if (typeof email !== 'string') return false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

module.exports = {
  isValidEmail
};