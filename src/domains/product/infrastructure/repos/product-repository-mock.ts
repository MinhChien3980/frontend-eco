import IProductRepository from '../../domain/repository';
import Product from '@/shared/entities/Product';
import FlexibleResponse from '@/shared/responses/FlexibleResponse';

export class ProductRepositoryMock implements IProductRepository {
  private products: Product[] = [
    Product.fromObject({
      id: 1,
      name: 'Premium Wireless Headphones',
      slug: 'premium-wireless-headphones',
      price: 299.99,
      originalPrice: 399.99,
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'],
      description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
      shortDescription: 'Premium wireless headphones with noise cancellation',
      categoryId: 1,
      categoryName: 'Electronics',
      brandId: 1,
      brandName: 'AudioTech',
      isActive: true,
      isFeatured: true,
      stockQuantity: 50,
      rating: 4.8,
      reviewCount: 125,
      tags: ['wireless', 'noise-cancellation', 'premium'],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
    }),
    Product.fromObject({
      id: 2,
      name: 'Organic Cotton T-Shirt',
      slug: 'organic-cotton-tshirt',
      price: 24.99,
      originalPrice: 29.99,
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'],
      description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors.',
      shortDescription: 'Sustainable organic cotton t-shirt',
      categoryId: 2,
      categoryName: 'Clothing',
      brandId: 2,
      brandName: 'EcoWear',
      isActive: true,
      isFeatured: false,
      stockQuantity: 100,
      rating: 4.5,
      reviewCount: 89,
      tags: ['organic', 'cotton', 'sustainable'],
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10'),
    }),
    Product.fromObject({
      id: 3,
      name: 'Stainless Steel Water Bottle',
      slug: 'stainless-steel-water-bottle',
      price: 34.99,
      images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop'],
      description: 'Durable stainless steel water bottle that keeps drinks cold for 24 hours.',
      shortDescription: 'Durable stainless steel water bottle',
      categoryId: 3,
      categoryName: 'Home & Garden',
      brandId: 3,
      brandName: 'HydraTech',
      isActive: true,
      isFeatured: true,
      stockQuantity: 75,
      rating: 4.7,
      reviewCount: 156,
      tags: ['stainless-steel', 'insulated', 'eco-friendly'],
      createdAt: new Date('2024-01-12'),
      updatedAt: new Date('2024-01-12'),
    }),
    Product.fromObject({
      id: 4,
      name: 'Smart Fitness Watch',
      slug: 'smart-fitness-watch',
      price: 199.99,
      originalPrice: 249.99,
      images: ['https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=400&fit=crop'],
      description: 'Advanced fitness tracking with heart rate monitoring and GPS capabilities.',
      shortDescription: 'Advanced fitness tracking watch',
      categoryId: 1,
      categoryName: 'Electronics',
      brandId: 4,
      brandName: 'FitTech',
      isActive: true,
      isFeatured: true,
      stockQuantity: 0,
      rating: 4.6,
      reviewCount: 203,
      tags: ['fitness', 'smartwatch', 'health'],
      createdAt: new Date('2024-01-08'),
      updatedAt: new Date('2024-01-08'),
    }),
    Product.fromObject({
      id: 5,
      name: 'Handcrafted Wooden Bowl',
      slug: 'handcrafted-wooden-bowl',
      price: 89.99,
      images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop'],
      description: 'Beautiful handcrafted wooden bowl made from sustainable materials.',
      shortDescription: 'Handcrafted sustainable wooden bowl',
      categoryId: 3,
      categoryName: 'Home & Garden',
      brandId: 5,
      brandName: 'ArtisanCraft',
      isActive: true,
      isFeatured: false,
      stockQuantity: 25,
      rating: 4.9,
      reviewCount: 67,
      tags: ['handcrafted', 'wooden', 'sustainable'],
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-05'),
    }),
    Product.fromObject({
      id: 6,
      name: 'Leather Wallet',
      slug: 'leather-wallet',
      price: 59.99,
      images: ['https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop'],
      description: 'Premium leather wallet with multiple card slots and RFID protection.',
      shortDescription: 'Premium leather wallet with RFID protection',
      categoryId: 4,
      categoryName: 'Accessories',
      brandId: 6,
      brandName: 'LeatherCraft',
      isActive: true,
      isFeatured: false,
      stockQuantity: 40,
      rating: 4.4,
      reviewCount: 92,
      tags: ['leather', 'premium', 'rfid-protection'],
      createdAt: new Date('2024-01-03'),
      updatedAt: new Date('2024-01-03'),
    }),
  ];

  async getProducts(
    page: number,
    limit: number,
    filters?: {
      categoryId?: number;
      brandId?: number;
      minPrice?: number;
      maxPrice?: number;
      search?: string;
      featured?: boolean;
    }
  ): Promise<FlexibleResponse<Product[]>> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    let filteredProducts = [...this.products];
    
    // Apply filters
    if (filters?.categoryId) {
      filteredProducts = filteredProducts.filter(p => p.categoryId === filters.categoryId);
    }
    if (filters?.brandId) {
      filteredProducts = filteredProducts.filter(p => p.brandId === filters.brandId);
    }
    if (filters?.minPrice) {
      filteredProducts = filteredProducts.filter(p => (p.price ?? 0) >= filters.minPrice!);
    }
    if (filters?.maxPrice) {
      filteredProducts = filteredProducts.filter(p => (p.price ?? 0) <= filters.maxPrice!);
    }
    if (filters?.search) {
      const query = filters.search.toLowerCase();
      filteredProducts = filteredProducts.filter(p =>
        p.name?.toLowerCase().includes(query) ||
        p.description?.toLowerCase().includes(query)
      );
    }
    if (filters?.featured) {
      filteredProducts = filteredProducts.filter(p => p.isFeatured);
    }
    
    // Apply pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    
    return FlexibleResponse.successWithMeta(paginatedProducts, 'Products retrieved successfully', {
      total: filteredProducts.length,
      page,
      limit,
      totalPages: Math.ceil(filteredProducts.length / limit)
    });
  }

  async getProductBySlug(slug: string): Promise<FlexibleResponse<Product>> {
    await new Promise(resolve => setTimeout(resolve, 50));
    const product = this.products.find(p => p.slug === slug);
    
    if (product) {
      return FlexibleResponse.success(product, 'Product found');
    }
    return FlexibleResponse.error('Product not found');
  }

  async getProductById(id: number): Promise<FlexibleResponse<Product>> {
    await new Promise(resolve => setTimeout(resolve, 50));
    const product = this.products.find(p => p.id === id);
    
    if (product) {
      return FlexibleResponse.success(product, 'Product found');
    }
    return FlexibleResponse.error('Product not found');
  }

  async searchProducts(
    query: string,
    filters?: {
      categoryId?: number;
      brandId?: number;
      minPrice?: number;
      maxPrice?: number;
    }
  ): Promise<FlexibleResponse<Product[]>> {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    let filteredProducts = [...this.products];
    
    // Apply search query
    const lowercaseQuery = query.toLowerCase();
    filteredProducts = filteredProducts.filter(p =>
      p.name?.toLowerCase().includes(lowercaseQuery) ||
      p.description?.toLowerCase().includes(lowercaseQuery)
    );
    
    // Apply additional filters
    if (filters?.categoryId) {
      filteredProducts = filteredProducts.filter(p => p.categoryId === filters.categoryId);
    }
    if (filters?.brandId) {
      filteredProducts = filteredProducts.filter(p => p.brandId === filters.brandId);
    }
    if (filters?.minPrice) {
      filteredProducts = filteredProducts.filter(p => (p.price ?? 0) >= filters.minPrice!);
    }
    if (filters?.maxPrice) {
      filteredProducts = filteredProducts.filter(p => (p.price ?? 0) <= filters.maxPrice!);
    }
    
    return FlexibleResponse.success(filteredProducts, 'Search completed successfully');
  }

  async getFeaturedProducts(limit?: number): Promise<FlexibleResponse<Product[]>> {
    await new Promise(resolve => setTimeout(resolve, 50));
    const featuredProducts = this.products.filter(p => p.isFeatured);
    
    if (limit) {
      return FlexibleResponse.success(featuredProducts.slice(0, limit), 'Featured products retrieved');
    }
    
    return FlexibleResponse.success(featuredProducts, 'Featured products retrieved');
  }

  async getRelatedProducts(productId: number, limit?: number): Promise<FlexibleResponse<Product[]>> {
    await new Promise(resolve => setTimeout(resolve, 50));
    const currentProduct = this.products.find(p => p.id === productId);
    
    if (!currentProduct) {
      return FlexibleResponse.error('Product not found');
    }
    
    // Get products from same category
    const relatedProducts = this.products
      .filter(p => p.id !== productId && p.categoryId === currentProduct.categoryId)
      .slice(0, limit || 4);
    
    return FlexibleResponse.success(relatedProducts, 'Related products retrieved');
  }

  async getProductsByCategory(
    categoryId: number,
    page: number,
    limit: number
  ): Promise<FlexibleResponse<Product[]>> {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const categoryProducts = this.products.filter(p => p.categoryId === categoryId);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = categoryProducts.slice(startIndex, endIndex);
    
    return FlexibleResponse.successWithMeta(paginatedProducts, 'Category products retrieved', {
      total: categoryProducts.length,
      page,
      limit,
      totalPages: Math.ceil(categoryProducts.length / limit)
    });
  }

  async getProductsByBrand(
    brandId: number,
    page: number,
    limit: number
  ): Promise<FlexibleResponse<Product[]>> {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const brandProducts = this.products.filter(p => p.brandId === brandId);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = brandProducts.slice(startIndex, endIndex);
    
    return FlexibleResponse.successWithMeta(paginatedProducts, 'Brand products retrieved', {
      total: brandProducts.length,
      page,
      limit,
      totalPages: Math.ceil(brandProducts.length / limit)
    });
  }
}
