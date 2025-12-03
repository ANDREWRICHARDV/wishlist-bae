import React from 'react';

interface CategoryScrollerProps {
  activeCategory: string;
  onCategorySelect: (category: string) => void;
}

export const CategoryScroller: React.FC<CategoryScrollerProps> = ({ activeCategory, onCategorySelect }) => {
  const categories = [
    "All Deals", "For You", "Tech & Gaming", "Laptops", "Monitors", 
    "Headphones", "Cameras", "Smart Home", "Accessories", "Outlet"
  ];

  return (
    <div className="border-b border-gray-800 bg-[#050A1A]">
      <div className="max-w-[1500px] mx-auto overflow-x-auto no-scrollbar py-3 px-4 flex items-center gap-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategorySelect(cat)}
            className={`whitespace-nowrap text-sm font-medium transition-colors border-b-2 pb-1 ${
              activeCategory === cat 
                ? 'text-bae-accent border-bae-accent' 
                : 'text-gray-400 border-transparent hover:text-white hover:border-gray-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};