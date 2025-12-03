
import React from 'react';
import { FilterType } from '../types';
import { Search, Heart, ArrowRight, Grid, List } from 'lucide-react';

interface WishlistHeaderProps {
  itemCount: number;
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
}

export const WishlistHeader: React.FC<WishlistHeaderProps> = ({ 
  itemCount, 
  activeFilter, 
  onFilterChange,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange
}) => {
  return (
    <div className="mb-10">
      
      {/* Title Section */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2 text-bae-blue font-medium text-sm">
          <Heart className="w-4 h-4 fill-current" />
          <span>MY COLLECTIONS</span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">Wishlist Items</h1>
        <p className="text-bae-subtext text-base max-w-2xl">
          Manage the gadgets you are eyeing. <span className="text-white">Price drops</span> and <span className="text-white">stock alerts</span> will appear here.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Filter Chips */}
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto no-scrollbar">
           <FilterChip 
             label={`All Items ${itemCount}`} 
             isActive={activeFilter === 'all'} 
             onClick={() => onFilterChange('all')} 
           />
           <FilterChip 
             label="Price Drop" 
             isActive={activeFilter === 'price-drop'} 
             onClick={() => onFilterChange('price-drop')} 
           />
           <FilterChip 
             label="In Stock" 
             isActive={activeFilter === 'in-stock'} 
             onClick={() => onFilterChange('in-stock')} 
           />
        </div>

        {/* Search & Sort */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative group flex-1 md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-500 group-focus-within:text-bae-cyan transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Find gadgets..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="block w-full pl-10 pr-10 py-2.5 bg-bae-card border border-gray-800 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-bae-blue focus:ring-1 focus:ring-bae-blue transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')}
                className="absolute inset-y-1 right-1 text-gray-500 hover:text-white px-2"
              >
                ×
              </button>
            )}
          </div>
          
          <div className="hidden md:flex items-center gap-2 text-gray-400 bg-bae-card p-1 rounded-xl border border-gray-800">
             <button 
               onClick={() => onViewModeChange('grid')}
               className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-gray-800 text-white shadow-sm' : 'hover:text-white'}`}
               title="Grid View"
             >
               <Grid className="w-4 h-4" />
             </button>
             <button 
               onClick={() => onViewModeChange('list')}
               className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-gray-800 text-white shadow-sm' : 'hover:text-white'}`}
               title="List View"
             >
               <List className="w-4 h-4" />
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};

const FilterChip: React.FC<{ 
  label: string; 
  isActive: boolean; 
  onClick: () => void;
}> = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`
      whitespace-nowrap px-5 py-2 text-sm font-medium rounded-full border transition-all duration-300
      ${isActive 
        ? 'bg-gray-800 border-gray-600 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
        : 'bg-transparent border-gray-800 text-gray-500 hover:border-gray-600 hover:text-gray-300'}
    `}
  >
    {label}
  </button>
);
