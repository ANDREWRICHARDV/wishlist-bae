import React from 'react';
import { Star, Check } from 'lucide-react';

interface SidebarFiltersProps {
  brands: string[];
  filters: {
    priceRange: [number, number];
    brands: string[];
    minRating: number | null;
  };
  setFilters: React.Dispatch<React.SetStateAction<{
    priceRange: [number, number];
    brands: string[];
    minRating: number | null;
  }>>;
}

export const SidebarFilters: React.FC<SidebarFiltersProps> = ({ brands, filters, setFilters }) => {
  
  const toggleBrand = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand) 
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  };

  return (
    <div className="flex flex-col gap-6 text-sm">
      
      {/* Department Section */}
      <div>
        <h3 className="font-bold text-white mb-2">Department</h3>
        <ul className="space-y-1 text-gray-400 pl-1">
          {['Laptops', 'Gaming Consoles', 'Headphones', 'Cameras', 'Monitors', 'Smart Home'].map(dept => (
            <li key={dept} className="hover:text-bae-cyan cursor-pointer">{dept}</li>
          ))}
        </ul>
      </div>

      {/* Customer Reviews */}
      <div>
        <h3 className="font-bold text-white mb-2">Customer Reviews</h3>
        <ul className="space-y-1 pl-1">
          {[4, 3, 2, 1].map(stars => (
            <li 
              key={stars} 
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 group"
              onClick={() => setFilters(prev => ({ ...prev, minRating: stars }))}
            >
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3.5 h-3.5 ${i < stars ? 'fill-current' : 'text-gray-700'}`} 
                  />
                ))}
              </div>
              <span className={`text-xs ${filters.minRating === stars ? 'text-bae-cyan font-bold' : 'text-gray-400 group-hover:text-bae-cyan'}`}>& Up</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Brands */}
      <div>
        <h3 className="font-bold text-white mb-2">Brands</h3>
        <div className="space-y-2 pl-1">
          {brands.map(brand => (
            <label key={brand} className="flex items-center gap-2 cursor-pointer hover:text-white text-gray-400">
              <div className={`w-4 h-4 border rounded flex items-center justify-center ${filters.brands.includes(brand) ? 'bg-bae-blue border-bae-blue text-white' : 'border-gray-600 bg-transparent'}`}>
                {filters.brands.includes(brand) && <Check className="w-3 h-3" />}
              </div>
              <input 
                type="checkbox" 
                className="hidden"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-bold text-white mb-2">Price</h3>
        <ul className="space-y-1 pl-1 text-gray-400">
          <li className="hover:text-bae-cyan cursor-pointer">Under $25</li>
          <li className="hover:text-bae-cyan cursor-pointer">$25 to $50</li>
          <li className="hover:text-bae-cyan cursor-pointer">$50 to $100</li>
          <li className="hover:text-bae-cyan cursor-pointer">$100 to $200</li>
          <li className="hover:text-bae-cyan cursor-pointer">$200 & Above</li>
        </ul>
      </div>

      {/* Prime Badge Mock */}
      <div className="flex items-center gap-2 mt-2">
        <div className="w-10 h-5 bg-[#00A8E1] rounded-sm flex items-center justify-center italic font-bold text-black text-xs">
          prime
        </div>
        <span className="text-gray-400">Eligible</span>
      </div>

    </div>
  );
};