import BaseDTO from '@/shared/dtos/BaseDTO';

/**
 * User Data Transfer Object
 * Used for transferring user data between application layers
 */
export default class UserDTO extends BaseDTO {
  id?: number;
  name?: string;
  email?: string;
  phoneNumber?: string;
  avatar?: string;
  dateOfBirth?: string; // ISO date string
  gender?: 'male' | 'female' | 'other';
  isVerified?: boolean;
  isActive?: boolean;
  lastLoginAt?: string; // ISO date string
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string

  constructor(data?: Partial<UserDTO>) {
    super();
    if (data) {
      Object.assign(this, data);
    }
  }

  /**
   * Create UserDTO from domain User entity
   */
  static fromEntity(user: any): UserDTO {
    return new UserDTO({
      id: user.id,
      name: user.name,
      email: user.email,
      phoneNumber: user.phoneNumber,
      avatar: user.avatar,
      dateOfBirth: user.dateOfBirth?.toISOString(),
      gender: user.gender,
      isVerified: user.isVerified,
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt?.toISOString(),
      createdAt: user.createdAt?.toISOString(),
      updatedAt: user.updatedAt?.toISOString(),
    });
  }

  /**
   * Convert to domain User entity data
   */
  toEntity(): any {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phoneNumber: this.phoneNumber,
      avatar: this.avatar,
      dateOfBirth: this.dateOfBirth ? new Date(this.dateOfBirth) : undefined,
      gender: this.gender,
      isVerified: this.isVerified,
      isActive: this.isActive,
      lastLoginAt: this.lastLoginAt ? new Date(this.lastLoginAt) : undefined,
      createdAt: this.createdAt ? new Date(this.createdAt) : undefined,
      updatedAt: this.updatedAt ? new Date(this.updatedAt) : undefined,
    };
  }

  /**
   * Get user display name
   */
  getDisplayName(): string {
    return this.name || this.email || this.phoneNumber || 'Unknown User';
  }
}
