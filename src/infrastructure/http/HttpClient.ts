import AHttp from './AHttp';

/**
 * Client-side HTTP implementation
 * Handles HTTP requests from the browser/client side
 */
export default class HttpClient extends AHttp {
  constructor() {
    const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
    super(baseURL);
  }

  /**
   * Get authentication token from localStorage or cookies
   */
  protected getAuthToken(): string | null {
    if (typeof window === 'undefined') {
      return null; // Server-side rendering
    }

    // Try to get token from localStorage first
    const token = localStorage.getItem('auth_token');
    if (token) {
      return token;
    }

    // Fallback to cookies if needed
    const cookies = document.cookie.split(';');
    const authCookie = cookies.find(cookie => 
      cookie.trim().startsWith('auth_token=')
    );
    
    if (authCookie) {
      return authCookie.split('=')[1];
    }

    return null;
  }

  /**
   * Handle unauthorized access
   * Redirect to login page and clear stored tokens
   */
  protected handleUnauthorized(): void {
    if (typeof window === 'undefined') {
      return; // Server-side rendering
    }

    // Clear stored tokens
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    
    // Clear auth cookie
    document.cookie = 'auth_token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    
    // Redirect to login page (avoid redirect loops)
    const currentPath = window.location.pathname;
    if (!currentPath.includes('/auth/login')) {
      window.location.href = '/auth/login';
    }
  }

  /**
   * Set authentication token
   */
  public setAuthToken(token: string): void {
    if (typeof window === 'undefined') {
      return;
    }

    localStorage.setItem('auth_token', token);
    
    // Also set as cookie for SSR
    const expires = new Date();
    expires.setDate(expires.getDate() + 7); // 7 days
    document.cookie = `auth_token=${token}; expires=${expires.toUTCString()}; path=/`;
  }

  /**
   * Clear authentication token
   */
  public clearAuthToken(): void {
    if (typeof window === 'undefined') {
      return;
    }

    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    document.cookie = 'auth_token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  }

  /**
   * Check if user is authenticated
   */
  public isAuthenticated(): boolean {
    return !!this.getAuthToken();
  }
}
