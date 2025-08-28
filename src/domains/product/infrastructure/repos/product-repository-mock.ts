import { ProductRepository } from '../../domain/repository';
import { Product, ProductEntity } from '../../domain/product';

export class ProductRepositoryMock implements ProductRepository {
  private products: Product[] = [
    ProductEntity.create({
      name: 'Premium Wireless Headphones',
      slug: 'premium-wireless-headphones',
      priceCents: 29999,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
      category: 'Electronics',
      inStock: true,
    }),
    ProductEntity.create({
      name: 'Organic Cotton T-Shirt',
      slug: 'organic-cotton-tshirt',
      priceCents: 2499,
      imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors.',
      category: 'Clothing',
      inStock: true,
    }),
    ProductEntity.create({
      name: 'Stainless Steel Water Bottle',
      slug: 'stainless-steel-water-bottle',
      priceCents: 3499,
      imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
      description: 'Durable stainless steel water bottle that keeps drinks cold for 24 hours.',
      category: 'Home & Garden',
      inStock: true,
    }),
    ProductEntity.create({
      name: 'Smart Fitness Watch',
      slug: 'smart-fitness-watch',
      priceCents: 19999,
      imageUrl: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=400&fit=crop',
      description: 'Advanced fitness tracking with heart rate monitoring and GPS capabilities.',
      category: 'Electronics',
      inStock: false,
    }),
    ProductEntity.create({
      name: 'Handcrafted Wooden Bowl',
      slug: 'handcrafted-wooden-bowl',
      priceCents: 8999,
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      description: 'Beautiful handcrafted wooden bowl made from sustainable materials.',
      category: 'Home & Garden',
      inStock: true,
    }),
    ProductEntity.create({
      name: 'Leather Wallet',
      slug: 'leather-wallet',
      priceCents: 5999,
      imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
      description: 'Premium leather wallet with multiple card slots and RFID protection.',
      category: 'Accessories',
      inStock: true,
    }),
  ];

  async list(): Promise<Product[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 100));
    return [...this.products];
  }

  async getBySlug(slug: string): Promise<Product | null> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return this.products.find(product => product.slug === slug) || null;
  }

  async getById(id: string): Promise<Product | null> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return this.products.find(product => product.id === id) || null;
  }

  async search(query: string): Promise<Product[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const lowercaseQuery = query.toLowerCase();
    return this.products.filter(product =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description?.toLowerCase().includes(lowercaseQuery) ||
      product.category?.toLowerCase().includes(lowercaseQuery)
    );
  }
}
