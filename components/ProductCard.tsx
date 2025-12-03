import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { ShoppingCart, Bell, Star, Zap, Trash2, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onRemove?: (id: string) => void;
  onAddToCart?: (id: string) => void;
  viewMode?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onRemove, 
  onAddToCart,
  viewMode = 'grid'
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.inStock) {
      if (onAddToCart) onAddToCart(product.id);
      setIsAdded(true);
      // Reset after 2 seconds
      setTimeout(() => setIsAdded(false), 2000);
    } else {
      alert(`You will be notified when ${product.title} is back in stock!`);
    }
  };

  const isList = viewMode === 'list';

  return (
    <div 
      className={`
        group relative bg-[#0C1224] rounded-2xl overflow-hidden border border-white/5 
        hover:border-bae-blue/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,102,255,0.15)] 
        flex ${isList ? 'flex-row h-48' : 'flex-col h-full'}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      
      {/* Remove Button (Top Right) */}
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(product.id);
          }}
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/40 text-gray-400 hover:text-red-500 hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
          title="Remove from wishlist"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}

      {/* Image Section */}
      <div className={`relative overflow-hidden bg-[#1A2338] ${isList ? 'w-48 aspect-auto' : 'aspect-[4/3] w-full'}`}>
        {/* Placeholder Gradient if Image Loads Slow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0C1224] to-[#1A2338]" />
        
        <img 
          src={product.image} 
          alt={product.title} 
          className="relative w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Status Tags */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isPriceDrop && (
            <span className="flex items-center gap-1 bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
              <Zap className="w-3 h-3 fill-current" /> Price Drop
            </span>
          )}
          {!product.inStock && (
             <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
               Out of Stock
             </span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1 p-5">
        
        {/* Category & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-bae-cyan uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs font-bold text-white">{product.rating}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className={`text-white font-bold leading-tight mb-2 group-hover:text-bae-blue transition-colors ${isList ? 'text-xl' : 'text-lg line-clamp-2'}`}>
          {product.title}
        </h3>

        {/* Specs/Desc */}
        <p className={`text-bae-subtext text-xs mb-4 ${isList ? 'line-clamp-3' : 'line-clamp-2'}`}>
          {product.specs} • {product.description}
        </p>

        {/* Footer: Price & Action */}
        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-500 line-through">${product.originalPrice}</span>
            )}
          </div>

          <button 
            onClick={handleAction}
            className={`
              relative overflow-hidden px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-300
              ${product.inStock 
                ? isAdded 
                  ? 'bg-green-500 text-white shadow-none' 
                  : 'bg-gradient-to-r from-bae-blue to-bae-cyan text-white shadow-[0_0_15px_rgba(0,102,255,0.4)] hover:shadow-[0_0_25px_rgba(0,102,255,0.6)]' 
                : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'}
            `}
          >
            <div className="relative z-10 flex items-center gap-2">
              {product.inStock ? (
                isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add</span>
                  </>
                )
              ) : (
                <>
                  <Bell className="w-4 h-4" />
                  <span>Notify</span>
                </>
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};