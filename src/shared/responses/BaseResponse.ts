/**
 * Base API Response wrapper
 * Standardizes all API responses across the application
 */
export default class BaseResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
  statusCode?: number;

  constructor(
    success: boolean,
    data?: T,
    message?: string,
    errors?: Record<string, string[]>,
    statusCode?: number
  ) {
    this.success = success;
    this.data = data;
    this.message = message;
    this.errors = errors;
    this.statusCode = statusCode;
  }

  /**
   * Create a successful response
   */
  static success<T>(data?: T, message?: string): BaseResponse<T> {
    return new BaseResponse(true, data, message);
  }

  /**
   * Create an error response
   */
  static error<T>(
    message: string,
    errors?: Record<string, string[]>,
    statusCode?: number
  ): BaseResponse<T> {
    return new BaseResponse<T>(false, undefined as T, message, errors, statusCode);
  }

  /**
   * Check if response is successful
   */
  isSuccess(): boolean {
    return this.success;
  }

  /**
   * Check if response has errors
   */
  hasErrors(): boolean {
    return !this.success || !!(this.errors && Object.keys(this.errors).length > 0);
  }
}
