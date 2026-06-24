/**
 * Application Routing Constants
 */
export const ROUTES = {
  HOME: import.meta.env.VITE_CATALOG_URL || '/',
  CHECKOUT: '/checkout/',
} as const;