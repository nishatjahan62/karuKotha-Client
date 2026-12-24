const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  google_denied: "Google sign-in was cancelled. You can try again anytime.",
  invalid_state:
    "Your Google sign-in session is invalid or has expired. Please try again.",
  nonce_mismatch:
    "We could not verify your Google sign-in request. Please try again.",
  google_unverified:
    "Your Google email address is not verified. Verify it with Google and try again.",
  google_failed:
    "Google sign-in failed. Please try again in a moment.",
  email_exists:
    "An account with this email already exists. Sign in with your password instead.",
  exchange_failed:
    "We could not complete Google sign-in. The sign-in code may have expired. Please try again.",
};

export function getOAuthErrorMessage(code: string | null | undefined): string {
  if (!code) {
    return "We could not complete Google sign-in. Please try again.";
  }

  return (
    OAUTH_ERROR_MESSAGES[code] ??
    "We could not complete Google sign-in. Please try again."
  );
}
