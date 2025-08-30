import User from './user';
import FlexibleResponse from '@/shared/responses/FlexibleResponse';

/**
 * User Repository Interface
 * Defines contract for user data access operations
 */
export default interface IUserRepository {
  /**
   * Find user by ID
   * @param id - User ID
   */
  findById(id: number): Promise<FlexibleResponse<User>>;

  /**
   * Find user by email
   * @param email - User email
   */
  findByEmail(email: string): Promise<FlexibleResponse<User>>;

  /**
   * Find user by phone number
   * @param phoneNumber - User phone number
   */
  findByPhoneNumber(phoneNumber: string): Promise<FlexibleResponse<User>>;

  /**
   * Create a new user
   * @param user - User data
   */
  create(user: Partial<User>): Promise<FlexibleResponse<User>>;

  /**
   * Update user information
   * @param id - User ID
   * @param user - Updated user data
   */
  update(id: number, user: Partial<User>): Promise<FlexibleResponse<User>>;

  /**
   * Delete user
   * @param id - User ID
   */
  delete(id: number): Promise<FlexibleResponse<boolean>>;

  /**
   * Check if phone number exists
   * @param phoneNumber - Phone number to check
   */
  checkPhoneExists(phoneNumber: string): Promise<FlexibleResponse<boolean>>;

  /**
   * Check if email exists
   * @param email - Email to check
   */
  checkEmailExists(email: string): Promise<FlexibleResponse<boolean>>;

  /**
   * Get user profile with authentication token
   * @param token - Authentication token
   */
  getProfile(token: string): Promise<FlexibleResponse<User>>;

  /**
   * Update user profile
   * @param token - Authentication token
   * @param profile - Profile data to update
   */
  updateProfile(token: string, profile: Partial<User>): Promise<FlexibleResponse<User>>;
}
