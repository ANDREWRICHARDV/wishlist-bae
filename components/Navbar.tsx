
import React from 'react';
import { Search, Bell, ShoppingBag, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  const handleNavClick = (e: React.MouseEvent, link: string) => {
    e.preventDefault();
    if (link === 'Wishlist') return;
    alert(`Navigating to ${link}... (Demo Only)`);
  };

  const handleThemeToggle = () => {
    alert("Theme toggle coming in next update!");
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#050A1A]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.location.reload()}>
          
          {/* Robot Mascot Icon */}
          <div className="relative w-10 h-10 rounded-2xl bg-[#00D1FF] shadow-[0_0_20px_rgba(0,209,255,0.4)] flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
             {/* Gloss Effect */}
             <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent opacity-80" />
             
             {/* Infinity Glasses */}
             <div className="relative z-10 w-7 h-4 flex items-center justify-center">
               <svg viewBox="0 0 24 12" className="w-full h-full drop-shadow-sm" fill="none" stroke="#050A1A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                 <path d="M18.5 2.5C16.5 2.5 15.5 3.5 14.5 5.5C13.5 7.5 12.5 7.5 12 7.5C11.5 7.5 10.5 7.5 9.5 5.5C8.5 3.5 7.5 2.5 5.5 2.5C3 2.5 1.5 4.5 1.5 7C1.5 9.5 3.5 11 5.5 11C7.5 11 9 9.5 10 7.5L14 4.5C15 2.5 16.5 1 18.5 1C21 1 22.5 3 22.5 5.5C22.5 8 21 9.5 18.5 9.5" stroke="#050A1A" strokeWidth="3" />
                 {/* Colored Reflections in lenses */}
                 <path d="M4 4.5C4 4.5 5 4.5 6 5.5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
                 <path d="M17 4.5C17 4.5 18 4.5 19 5.5" stroke="#EC4899" strokeWidth="1.5" strokeLinecap="round" />
               </svg>
             </div>
          </div>

          {/* Text Logo */}
          <div className="flex flex-col items-start justify-center -space-y-0.5">
            <span className="text-2xl font-[900] tracking-tighter text-white leading-none drop-shadow-[0_2px_10px_rgba(0,102,255,0.3)] group-hover:text-[#00D1FF] transition-colors">
              BAE
            </span>
            <div className="bg-[#0C1224] border border-[#0066FF]/30 px-2 py-[2px] rounded-full mt-1">
              <span className="text-[10px] font-bold text-[#00D1FF] tracking-wide block leading-none">
                Shop at Ease!
              </span>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Shop', 'Deals', 'Wishlist', 'Orders'].map((link) => (
            <a 
              key={link} 
              href="#" 
              onClick={(e) => handleNavClick(e, link)}
              className={`text-sm font-medium transition-colors ${
                link === 'Wishlist' ? 'text-white' : 'text-bae-subtext hover:text-white'
              }`}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button onClick={handleThemeToggle} className="text-bae-subtext hover:text-white transition-colors">
            <Sun className="w-5 h-5" />
          </button>
          
          <button 
            className="relative group cursor-pointer text-bae-subtext hover:text-white transition-colors"
            onClick={() => alert(`You have ${cartCount} items in your cart!`)}
          >
            <ShoppingBag className="w-5 h-5 group-hover:text-white transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-bae-blue text-[10px] font-bold text-white flex items-center justify-center rounded-full shadow-lg animate-scale-in">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </nav>
  );
};
