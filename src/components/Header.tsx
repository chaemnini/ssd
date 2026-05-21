import { useState } from 'react';
import { ShoppingBag, Globe, Menu, X } from 'lucide-react';
interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  currency: 'KRW' | 'USD';
  onToggleCurrency: () => void;
}

export default function Header({
  cartCount,
  onOpenCart,
  currency,
  onToggleCurrency
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-off-white/90 sticky top-0 border-b border-charcoal/10 backdrop-blur-md z-40 transition-all">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-charcoal cursor-pointer hover:opacity-85 transition-opacity"
        >
          Sungsimdang
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-10 items-center">
          <button 
            onClick={() => scrollToSection('products')} 
            className="font-sans text-xs font-bold tracking-widest text-slate-grey hover:text-ochre transition-all uppercase cursor-pointer"
          >
            Products
          </button>
          <button 
            onClick={() => scrollToSection('story')} 
            className="font-sans text-xs font-bold tracking-widest text-slate-grey hover:text-ochre transition-all uppercase cursor-pointer"
          >
            Story
          </button>
          <button 
            onClick={() => scrollToSection('reviews')} 
            className="font-sans text-xs font-bold tracking-widest text-slate-grey hover:text-ochre transition-all uppercase cursor-pointer"
          >
            Reviews
          </button>
          <button 
            onClick={() => scrollToSection('location')} 
            className="font-sans text-xs font-bold tracking-widest text-slate-grey hover:text-ochre transition-all uppercase cursor-pointer"
          >
            Location
          </button>
        </nav>

        {/* Right Interactions */}
        <div className="flex items-center gap-4">
          {/* Currency Switcher */}
          <button
            onClick={onToggleCurrency}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-charcoal/10 text-xs font-semibold tracking-wider uppercase hover:border-ochre hover:text-ochre transition-all cursor-pointer bg-white"
            title="Toggle currency format"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{currency}</span>
          </button>

          {/* Shopping Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2 border border-charcoal text-charcoal hover:bg-charcoal hover:text-white transition-all duration-300 cursor-pointer bg-white flex items-center justify-center"
            aria-label="Toggle cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-ochre text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-charcoal border border-charcoal/10 bg-white"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-charcoal/10 bg-off-white px-6 py-8 flex flex-col gap-6 animate-fadeIn">
          <button 
            onClick={() => scrollToSection('products')}
            className="font-sans text-sm font-bold tracking-widest text-slate-grey hover:text-ochre transition-all uppercase text-left py-2 border-b border-charcoal/5"
          >
            Products
          </button>
          <button 
            onClick={() => scrollToSection('story')}
            className="font-sans text-sm font-bold tracking-widest text-slate-grey hover:text-ochre transition-all uppercase text-left py-2 border-b border-charcoal/5"
          >
            Story
          </button>
          <button 
            onClick={() => scrollToSection('reviews')}
            className="font-sans text-sm font-bold tracking-widest text-slate-grey hover:text-ochre transition-all uppercase text-left py-2 border-b border-charcoal/5"
          >
            Reviews
          </button>
          <button 
            onClick={() => scrollToSection('location')}
            className="font-sans text-sm font-bold tracking-widest text-slate-grey hover:text-ochre transition-all uppercase text-left py-2 border-b border-charcoal/5"
          >
            Location
          </button>
        </div>
      )}
    </header>
  );
}
