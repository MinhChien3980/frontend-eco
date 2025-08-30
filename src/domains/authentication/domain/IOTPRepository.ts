import FlexibleResponse from '@/shared/responses/FlexibleResponse';

/**
 * OTP Repository Interface
 * Defines contract for OTP (One-Time Password) operations
 */
export default interface IOTPRepository {
  /**
   * Send OTP to phone number
   * @param phoneNumber - Phone number to send OTP to
   */
  sendOTP(phoneNumber: string): Promise<FlexibleResponse<{
    message: string;
    otpId?: string;
    expiresAt?: Date;
  }>>;

  /**
   * Verify OTP code
   * @param phoneNumber - Phone number
   * @param otpCode - OTP code to verify
   * @param otpId - Optional OTP ID for tracking
   */
  verifyOTP(
    phoneNumber: string, 
    otpCode: string, 
    otpId?: string
  ): Promise<FlexibleResponse<{
    isValid: boolean;
    token?: string;
    user?: Record<string, unknown>;
    message: string;
  }>>;

  /**
   * Resend OTP to phone number
   * @param phoneNumber - Phone number to resend OTP to
   */
  resendOTP(phoneNumber: string): Promise<FlexibleResponse<{
    message: string;
    otpId?: string;
    expiresAt?: Date;
  }>>;

  /**
   * Check OTP rate limiting
   * @param phoneNumber - Phone number to check
   */
  checkRateLimit(phoneNumber: string): Promise<FlexibleResponse<{
    canSend: boolean;
    waitTime?: number;
    message: string;
  }>>;
}
