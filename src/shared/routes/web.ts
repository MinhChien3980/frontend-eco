/**
 * Web route constants
 * Centralized route definitions for consistent navigation
 */
export const WEB_ROUTES = {
  // Public routes
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',

  // Authentication routes
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_OTP: '/auth/verify-otp',
  },

  // Account management routes
  ACCOUNT: {
    ROOT: '/account',
    PROFILE: '/account/profile',
    ADDRESS: '/account/address',
    APPOINTMENTS: '/account/appointments',
    ORDERS: '/account/orders',
    SETTINGS: '/account/settings',
  },

  // Product and service routes
  PRODUCTS_SERVICES: {
    ROOT: '/products-services',
    DETAIL: (slug: string) => `/products-services/${slug}`,
    CATEGORY: (category: string) => `/category/${category}`,
  },

  // Shop routes
  SHOP: {
    ROOT: '/shop',
    DETAIL: (id: string) => `/shop/detail/${id}`,
    SERVICES: (shopId: string) => `/shop/${shopId}/services`,
  },

  // Booking routes
  BOOKING: {
    ROOT: '/booking',
    RESULT: '/booking/result',
    CONFIRMATION: (id: string) => `/booking/confirmation/${id}`,
  },

  // Brand routes
  BRANDS: {
    ROOT: '/brands',
    DETAIL: (brand: string) => `/brands/${brand}`,
  },

  // Tracking routes
  TRACKING: {
    ROOT: '/tracking',
    ORDER: (orderId: string) => `/tracking/${orderId}`,
  },

  // API routes (for internal API calls)
  API: {
    AUTH: '/api/auth',
    PRODUCTS: '/api/products',
    ORDERS: '/api/orders',
    SHOPS: '/api/shops',
    BOOKINGS: '/api/bookings',
  },
} as const;

/**
 * Helper function to build route with locale
 * @param locale - Language locale (e.g., 'en', 'vi')
 * @param route - Route path
 * @returns Localized route
 */
export function getLocalizedRoute(locale: string, route: string): string {
  return `/${locale}${route}`;
}

/**
 * Helper function to check if route requires authentication
 * @param route - Route path to check
 * @returns true if route requires authentication
 */
export function isProtectedRoute(route: string): boolean {
  const protectedPrefixes = [
    WEB_ROUTES.ACCOUNT.ROOT,
    WEB_ROUTES.BOOKING.ROOT,
  ];

  return protectedPrefixes.some(prefix => route.startsWith(prefix));
}
