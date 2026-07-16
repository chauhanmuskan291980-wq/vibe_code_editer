/**
 * Routes available without authentication.
 */
export const publicRoutes: string[] = [
  "/",
  "/about",
  "/pricing",
];

/**
 * Authentication pages.
 *
 * Logged-in users visiting these pages will be redirected
 * to DEFAULT_LOGIN_REDIRECT.
 */
export const authRoutes: string[] = [
  "/auth/login",
  "/auth/register",
  "/auth/error",
  "/auth/forgot-password",
  "/auth/reset-password",
];

/**
 * Auth.js API route prefix.
 *
 * Routes beginning with this prefix should always be allowed
 * because Auth.js uses them internally.
 */
export const apiAuthPrefix = "/api/auth";

/**
 * Page to open after successful login.
 */
export const DEFAULT_LOGIN_REDIRECT = "/dashboard";