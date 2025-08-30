import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import FlexibleResponse from '@/shared/responses/FlexibleResponse';

/**
 * Abstract HTTP Client base class
 * Provides common HTTP functionality for all repository implementations
 */
export default abstract class AHttp {
  protected client: AxiosInstance;
  protected baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  /**
   * Setup request and response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add authentication token if available
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Add any custom headers
        const customHeaders = this.getCustomHeaders();
        if (customHeaders) {
          Object.assign(config.headers, customHeaders);
        }

        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        return response;
      },
      (error) => {
        // Handle common error scenarios
        if (error.response?.status === 401) {
          this.handleUnauthorized();
        }
        
        return Promise.reject(error);
      }
    );
  }

  /**
   * Get authentication token (override in subclasses)
   */
  protected abstract getAuthToken(): string | null;

  /**
   * Get custom headers (override in subclasses if needed)
   */
  protected getCustomHeaders(): Record<string, string> | null {
    return null;
  }

  /**
   * Handle unauthorized access (override in subclasses)
   */
  protected abstract handleUnauthorized(): void;

  /**
   * Make GET request
   */
  protected async get<T>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<FlexibleResponse<T>> {
    try {
      const response: AxiosResponse = await this.client.get(endpoint, config);
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  /**
   * Make POST request
   */
  protected async post<T>(
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<FlexibleResponse<T>> {
    try {
      const response: AxiosResponse = await this.client.post(endpoint, data, config);
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  /**
   * Make PUT request
   */
  protected async put<T>(
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<FlexibleResponse<T>> {
    try {
      const response: AxiosResponse = await this.client.put(endpoint, data, config);
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  /**
   * Make DELETE request
   */
  protected async delete<T>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<FlexibleResponse<T>> {
    try {
      const response: AxiosResponse = await this.client.delete(endpoint, config);
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  /**
   * Handle successful response
   */
  private handleResponse<T>(response: AxiosResponse): FlexibleResponse<T> {
    const { data, status } = response;
    
    return new FlexibleResponse<T>(
      true,
      data.data || data,
      data.message || 'Success',
      undefined,
      status,
      data.meta
    );
  }

  /**
   * Handle error response
   */
  private handleError<T>(error: unknown): FlexibleResponse<T> {
    const err = error as any;
    if (err.response) {
      // Server responded with error status
      const { data, status } = err.response;
      return new FlexibleResponse<T>(
        false,
        undefined,
        data.message || err.message || 'An error occurred',
        data.errors,
        status
      );
    } else if (err.request) {
      // Network error
      return new FlexibleResponse<T>(
        false,
        undefined,
        'Network error. Please check your connection.',
        undefined,
        0
      );
    } else {
      // Other error
      return new FlexibleResponse<T>(
        false,
        undefined,
        err.message || 'An unexpected error occurred',
        undefined,
        0
      );
    }
  }
}
