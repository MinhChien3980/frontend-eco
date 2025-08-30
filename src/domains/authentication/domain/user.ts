import BaseEntity from '@/shared/entities/BaseEntity';

/**
 * User domain entity
 * Represents a user in the system following DDD principles
 */
export default class User extends BaseEntity {
  name?: string;
  email?: string;
  phoneNumber?: string;
  avatar?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  isVerified?: boolean;
  isActive?: boolean;
  lastLoginAt?: Date;

  constructor(
    id?: number,
    name?: string,
    email?: string,
    phoneNumber?: string,
    avatar?: string,
    dateOfBirth?: Date,
    gender?: 'male' | 'female' | 'other',
    isVerified?: boolean,
    isActive?: boolean,
    lastLoginAt?: Date
  ) {
    super();
    this.id = id;
    this.name = name;
    this.email = email;
    this.phoneNumber = phoneNumber;
    this.avatar = avatar;
    this.dateOfBirth = dateOfBirth;
    this.gender = gender;
    this.isVerified = isVerified ?? false;
    this.isActive = isActive ?? true;
    this.lastLoginAt = lastLoginAt;
  }

  /**
   * Get user's display name
   */
  getDisplayName(): string {
    return this.name || this.email || this.phoneNumber || 'Unknown User';
  }

  /**
   * Check if user's profile is complete
   */
  isProfileComplete(): boolean {
    return !!(this.name && this.email && this.phoneNumber);
  }

  /**
   * Check if user can perform actions (verified and active)
   */
  canPerformActions(): boolean {
    return this.isVerified === true && this.isActive === true;
  }

  /**
   * Update last login timestamp
   */
  updateLastLogin(): void {
    this.lastLoginAt = new Date();
  }

  /**
   * Create User from plain object
   */
  static fromObject(data: any): User {
    return new User(
      data.id,
      data.name,
      data.email,
      data.phoneNumber,
      data.avatar,
      data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
      data.gender,
      data.isVerified,
      data.isActive,
      data.lastLoginAt ? new Date(data.lastLoginAt) : undefined
    );
  }
}
