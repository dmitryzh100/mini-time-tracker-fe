export const API_ENDPOINTS = {
  // Auth
  AUTH_SIGN_UP: "/auth/sign-up",
  AUTH_SIGN_IN: "/auth/sign-in",
  AUTH_SIGN_OUT: "/auth/sign-out",
  AUTH_REFRESH: "/auth/refresh",
  AUTH_FORGOT_PASSWORD: "/auth/forgot-password",
  AUTH_RESET_PASSWORD: "/auth/reset-password",
  AUTH_VERIFY_EMAIL: "/auth/verify-email",
  AUTH_RESEND_VERIFICATION: "/auth/resend-verification",

  // Projects
  PROJECTS: "/projects",

  // Time Entries
  TIME_ENTRIES: "/time-entries",
  TIME_ENTRIES_ALL: "/time-entries/all",

  // Leaves
  LEAVES: "/leaves",
} as const;
