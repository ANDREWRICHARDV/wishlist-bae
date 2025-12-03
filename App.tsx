
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { WishlistHeader } from './components/WishlistHeader';
import { ProductCard } from './components/ProductCard';
import { PRODUCTS } from './data';
import { Product, FilterType } from './types';

function App() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(2); // Starting with 2 notification items from design
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleRemove = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleAddToCart = (id: string) => {
    setCartCount(prev => prev + 1);
  };

  const filteredProducts = products.filter(product => {
    // 1. Text Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matches = product.title.toLowerCase().includes(q) || 
                      product.category.toLowerCase().includes(q) ||
                      product.brand.toLowerCase().includes(q);
      if (!matches) return false;
    }

    // 2. Chip Filter
    if (activeFilter === 'price-drop') return product.isPriceDrop;
    if (activeFilter === 'in-stock') return product.inStock;
    
    return true;
  });

  return (
    <div className="min-h-screen bg-[#050A1A] font-sans pb-20">
      <Navbar cartCount={cartCount} />
      
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <WishlistHeader 
          itemCount={products.length}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {filteredProducts.length > 0 ? (
          <div className={`grid gap-6 ${viewMode === 'list' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'}`}>
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onRemove={handleRemove}
                onAddToCart={handleAddToCart}
                viewMode={viewMode}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-bae-card/30 rounded-3xl border border-white/5">
            <div className="text-gray-500 text-lg mb-2">No items found.</div>
            <p className="text-gray-600 text-sm mb-6">Try adjusting your search or filters.</p>
            <button 
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="px-6 py-2 bg-bae-blue/10 text-bae-blue rounded-full text-sm font-bold hover:bg-bae-blue/20 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
