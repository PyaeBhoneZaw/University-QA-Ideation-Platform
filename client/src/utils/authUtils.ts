export const checkSessionExpiration = (
  sessionExpiredAt: string | null
): boolean => {
  const now = Date.now();
  const sessionExpirationTime = sessionExpiredAt
    ? new Date(sessionExpiredAt).getTime()
    : NaN;

  if (isNaN(sessionExpirationTime)) {
    console.error("Invalid session expiration time:", sessionExpiredAt);
    return true;
  }

  return sessionExpirationTime < now;
};
