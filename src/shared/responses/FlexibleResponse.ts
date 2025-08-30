import BaseResponse from './BaseResponse';

/**
 * Flexible response wrapper that can handle various response formats
 * Extends BaseResponse with additional flexibility for different API structures
 */
export default class FlexibleResponse<T = unknown> extends BaseResponse<T> {
  meta?: {
    pagination?: {
      total: number;
      perPage: number;
      currentPage: number;
      lastPage: number;
    };
    [key: string]: unknown;
  };

  constructor(
    success: boolean,
    data?: T,
    message?: string,
    errors?: Record<string, string[]>,
    statusCode?: number,
    meta?: Record<string, unknown>
  ) {
    super(success, data, message, errors, statusCode);
    this.meta = meta;
  }

  /**
   * Create a successful response with metadata
   */
  static successWithMeta<T>(
    data?: T,
    message?: string,
    meta?: Record<string, unknown>
  ): FlexibleResponse<T> {
    return new FlexibleResponse(true, data, message, undefined, undefined, meta);
  }

  static success<T>(data?: T, message?: string): FlexibleResponse<T> {
    return new FlexibleResponse(true, data, message);
  }

  static error<T>(
    message: string,
    errors?: Record<string, string[]>,
    statusCode?: number
  ): FlexibleResponse<T> {
    return new FlexibleResponse<T>(false, undefined as T, message, errors, statusCode);
  }

  /**
   * Create a paginated response
   */
  static paginated<T>(
    data: T,
    pagination: {
      total: number;
      perPage: number;
      currentPage: number;
      lastPage: number;
    },
    message?: string
  ): FlexibleResponse<T> {
    return new FlexibleResponse(
      true,
      data,
      message,
      undefined,
      undefined,
      { pagination }
    );
  }

  /**
   * Check if response has pagination metadata
   */
  hasPagination(): boolean {
    return !!(this.meta?.pagination);
  }

  /**
   * Get pagination info
   */
  getPagination() {
    return this.meta?.pagination;
  }
}
