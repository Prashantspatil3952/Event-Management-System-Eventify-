export function cleanText(value, field, maxLength = 120) {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`${field} is required.`);
  const cleaned = value.trim();
  if (cleaned.length > maxLength) throw new Error(`${field} must be ${maxLength} characters or fewer.`);
  return cleaned;
}

export function validEmail(value) {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
