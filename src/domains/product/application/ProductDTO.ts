import BaseDTO from '@/shared/dtos/BaseDTO';

/**
 * Product Data Transfer Object
 * Used for transferring product data between application layers
 */
export default class ProductDTO extends BaseDTO {
  id?: number;
  name?: string;
  description?: string;
  shortDescription?: string;
  price?: number;
  originalPrice?: number;
  slug?: string;
  sku?: string;
  images?: string[];
  categoryId?: number;
  categoryName?: string;
  brandId?: number;
  brandName?: string;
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
  createdAt?: string;
  updatedAt?: string;

  constructor(data?: Partial<ProductDTO>) {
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
   * Get formatted original price
   */
  getFormattedOriginalPrice(currency = 'VND'): string {
    if (!this.originalPrice) return 'N/A';
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: currency,
    }).format(this.originalPrice);
  }

  /**
   * Check if product is available for purchase
   */
  isAvailable(): boolean {
    return this.isActive === true && this.isInStock();
  }

  /**
   * Get product URL
   */
  getUrl(): string {
    return `/products/${this.slug || this.id}`;
  }

  /**
   * Create ProductDTO from entity
   */
  static fromEntity(product: any): ProductDTO {
    return new ProductDTO({
      id: product.id,
      name: product.name,
      description: product.description,
      shortDescription: product.shortDescription,
      price: product.price,
      originalPrice: product.originalPrice,
      slug: product.slug,
      sku: product.sku,
      images: product.images,
      categoryId: product.categoryId,
      categoryName: product.categoryName,
      brandId: product.brandId,
      brandName: product.brandName,
      isActive: product.isActive,
      isFeatured: product.isFeatured,
      stockQuantity: product.stockQuantity,
      weight: product.weight,
      dimensions: product.dimensions,
      tags: product.tags,
      rating: product.rating,
      reviewCount: product.reviewCount,
      metadata: product.metadata,
      createdAt: product.createdAt?.toISOString(),
      updatedAt: product.updatedAt?.toISOString(),
    });
  }

  /**
   * Convert DTO to Product entity
   */
  toEntity(): any {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      shortDescription: this.shortDescription,
      price: this.price,
      originalPrice: this.originalPrice,
      slug: this.slug,
      sku: this.sku,
      images: this.images,
      categoryId: this.categoryId,
      categoryName: this.categoryName,
      brandId: this.brandId,
      brandName: this.brandName,
      isActive: this.isActive,
      isFeatured: this.isFeatured,
      stockQuantity: this.stockQuantity,
      weight: this.weight,
      dimensions: this.dimensions,
      tags: this.tags,
      rating: this.rating,
      reviewCount: this.reviewCount,
      metadata: this.metadata,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
