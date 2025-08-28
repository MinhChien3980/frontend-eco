"use client";

import { useState } from 'react';
import { ProductGrid } from '@/domains/product/ui/components/product-grid';
import { useProducts } from '@/domains/product/ui/hooks/use-products';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Search } from 'lucide-react';

export default function ProductsPage() {
  const { products, isLoading, error, search } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    search(query);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    // Refetch all products
    window.location.reload();
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>
            {error}. Please try refreshing the page.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Our Products</h1>
        <p className="text-muted-foreground">
          Discover our curated collection of sustainable and eco-friendly products.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products by name, description, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
              className="w-full pl-10 pr-4 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
          </div>
          <button
            onClick={() => handleSearch(searchQuery)}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            Search
          </button>
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="px-6 py-2 border border-input bg-background text-foreground rounded-md hover:bg-accent transition-colors"
            >
              Clear
            </button>
          )}
        </div>

        {searchQuery && (
          <div className="text-sm text-muted-foreground">
            Showing results for &quot;{searchQuery}&quot; • {products.length} product{products.length !== 1 ? 's' : ''} found
          </div>
        )}
      </div>

      {/* Products Grid */}
      <ProductGrid products={products} isLoading={isLoading} />
    </div>
  );
}
