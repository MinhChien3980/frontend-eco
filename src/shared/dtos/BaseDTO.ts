/**
 * Base Data Transfer Object class
 * All DTOs should extend this base class for consistency
 */
export default abstract class BaseDTO {
  /**
   * Convert the DTO to a plain object
   * @returns Plain object representation
   */
  toObject(): any {
    return Object.assign({}, this);
  }

  /**
   * Create a new instance from plain object data
   * @param data - Plain object data
   */
  static fromObject<T extends BaseDTO>(this: new () => T, data: Record<string, unknown>): T {
    const instance = new this();
    Object.assign(instance, data);
    return instance;
  }
}
