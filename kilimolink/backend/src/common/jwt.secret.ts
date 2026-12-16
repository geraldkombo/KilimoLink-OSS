const PLACEHOLDERS = new Set([
  'change_me_in_production',
  'placeholder-REDACTED-ROTATE-THIS-SECRET',
  'dev-secret',
  'test-secret',
  'ci-test-secret',
]);

export function resolveJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  const usable =
    secret !== undefined &&
    secret.trim() !== '' &&
    !PLACEHOLDERS.has(secret);
  if (usable) {
    if (process.env.NODE_ENV === 'production' && secret.length < 32) {
      throw new Error('JWT_SECRET must be at least 32 characters in production');
    }
    return secret;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET must be set to a strong value in production');
  }
  return 'dev-secret';
}
