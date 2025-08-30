import BaseEntity from './BaseEntity';

/**
 * Product domain entity
 * Represents a product in the e-commerce system
 */
export default class Product extends BaseEntity {
  name?: string;
  description?: string;
  shortDescription?: string;
  price?: number;
  originalPrice?: number;
  slug?: string;
  sku?: string;
  images?: string[];
  categoryId?: number;
  brandId?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  stockQuantity?: number;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  tags?: string[];
  rating?: number;
  reviewCount?: number;
  metadata?: Record<string, unknown>;

  constructor(data?: Partial<Product>) {
    super();
    if (data) {
      Object.assign(this, data);
    }
  }

  /**
   * Get the primary image URL
   */
  getPrimaryImage(): string | undefined {
    return this.images && this.images.length > 0 ? this.images[0] : undefined;
  }

  /**
   * Check if product is on sale
   */
  isOnSale(): boolean {
    return !!(this.originalPrice && this.price && this.originalPrice > this.price);
  }

  /**
   * Calculate discount percentage
   */
  getDiscountPercentage(): number {
    if (!this.isOnSale() || !this.originalPrice || !this.price) {
      return 0;
    }
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }

  /**
   * Check if product is in stock
   */
  isInStock(): boolean {
    return (this.stockQuantity ?? 0) > 0;
  }

  /**
   * Get formatted price
   */
  getFormattedPrice(currency = 'VND'): string {
    if (!this.price) return 'N/A';
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: currency,
    }).format(this.price);
  }

  /**
   * Check if product is available for purchase
   */
  isAvailable(): boolean {
    return this.isActive === true && this.isInStock();
  }

  /**
   * Create Product from plain object
   */
  static fromObject(data: any): Product {
    const product = new Product();
    Object.assign(product, data);
    
    // Handle date fields
    if (data.createdAt) product.createdAt = new Date(data.createdAt);
    if (data.updatedAt) product.updatedAt = new Date(data.updatedAt);
    
    return product;
  }
}
