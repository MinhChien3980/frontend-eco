import BaseDTO from '@/shared/dtos/BaseDTO';

/**
 * Verify OTP Data Transfer Object
 * Used for OTP verification requests
 */
export default class VerifyOtpDTO extends BaseDTO {
  phoneNumber: string;
  otpCode: string;
  otpId?: string;

  constructor(phoneNumber: string, otpCode: string, otpId?: string) {
    super();
    this.phoneNumber = phoneNumber;
    this.otpCode = otpCode;
    this.otpId = otpId;
  }

  /**
   * Validate the DTO data
   */
  validate(): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!this.phoneNumber || this.phoneNumber.trim().length === 0) {
      errors.push('Phone number is required');
    }

    if (!this.otpCode || this.otpCode.trim().length === 0) {
      errors.push('OTP code is required');
    }

    if (this.otpCode && this.otpCode.length !== 6) {
      errors.push('OTP code must be 6 digits');
    }

    if (this.otpCode && !/^\d{6}$/.test(this.otpCode)) {
      errors.push('OTP code must contain only digits');
    }

    // Validate phone number format (Vietnamese phone numbers)
    const phoneRegex = /^(\+84|84|0)[3-9]\d{8}$/;
    if (this.phoneNumber && !phoneRegex.test(this.phoneNumber.replace(/\s/g, ''))) {
      errors.push('Invalid phone number format');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Normalize phone number format
   */
  normalizePhoneNumber(): void {
    if (!this.phoneNumber) return;

    // Remove all spaces and special characters
    let normalized = this.phoneNumber.replace(/\s/g, '');
    
    // Convert to international format
    if (normalized.startsWith('0')) {
      normalized = '+84' + normalized.substring(1);
    } else if (normalized.startsWith('84')) {
      normalized = '+' + normalized;
    } else if (!normalized.startsWith('+84')) {
      normalized = '+84' + normalized;
    }

    this.phoneNumber = normalized;
  }
}
