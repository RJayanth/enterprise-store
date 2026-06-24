/**
 * Application Routing Constants
 */
export const ROUTES = {
  HOME: '/',
  CHECKOUT: process.env.NEXT_PUBLIC_CHECKOUT_URL || '/checkout/',
} as const;