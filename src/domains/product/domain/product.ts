export interface Product {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly priceCents: number;
  readonly imageUrl?: string;
  readonly description?: string;
  readonly category?: string;
  readonly inStock: boolean;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly formattedPrice: string;
}

export class ProductEntity implements Product {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly slug: string,
    public readonly priceCents: number,
    public readonly imageUrl?: string,
    public readonly description?: string,
    public readonly category?: string,
    public readonly inStock: boolean = true,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date()
  ) {}

  get formattedPrice(): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(this.priceCents / 100);
  }

  get isAvailable(): boolean {
    return this.inStock;
  }

  static create(data: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'formattedPrice'>): ProductEntity {
    return new ProductEntity(
      crypto.randomUUID(),
      data.name,
      data.slug,
      data.priceCents,
      data.imageUrl,
      data.description,
      data.category,
      data.inStock,
      new Date(),
      new Date()
    );
  }
}
