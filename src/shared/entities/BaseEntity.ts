/**
 * Base Entity class following Domain-Driven Design principles
 * All domain entities should extend this base class
 */
export default abstract class BaseEntity {
  id?: number;
  createdAt?: Date;
  updatedAt?: Date;

  /**
   * Check if this entity is equal to another entity
   * @param other - Another entity to compare with
   * @returns true if entities are equal
   */
  equals(other: BaseEntity): boolean {
    if (!other || this.constructor !== other.constructor) {
      return false;
    }
    
    return this.id === other.id;
  }

  /**
   * Check if this entity has a valid ID
   * @returns true if entity has an ID
   */
  hasId(): boolean {
    return this.id !== undefined && this.id !== null;
  }

  /**
   * Convert entity to plain object
   * @returns Plain object representation
   */
  toObject(): Record<string, unknown> {
    return Object.assign({}, this) as Record<string, unknown>;
  }
}
