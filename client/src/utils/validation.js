export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const getPasswordStrength = (password) => {
  if (!password) return 'weak';
  if (password.length < 6) return 'weak';
  if (password.length < 10) return 'medium';
  if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(password))
    return 'strong';
  return 'medium';
};
