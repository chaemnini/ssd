interface FooterProps {
  onStoryClick: () => void;
  onProductsClick: () => void;
}

export default function Footer({ onStoryClick, onProductsClick }: FooterProps) {
  return (
    <footer className="bg-[#FAF9F5] border-t border-charcoal/10 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center md:items-end gap-12">
        
        {/* Left Side Group */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-serif text-2xl font-bold text-charcoal tracking-tight cursor-pointer hover:opacity-80 transition-opacity mb-3"
          >
            Sungsimdang
          </button>
          
          <p className="font-sans text-xs text-slate-grey/80">
            © 1956 Sungsimdang Bakery. Bread is My Life. All Rights Reserved.
          </p>
        </div>

        {/* Right Nav Links */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
          <button
            onClick={onStoryClick}
            className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#4A5568] hover:text-ochre transition-colors cursor-pointer"
          >
            Philosophy
          </button>
          <button
            onClick={onProductsClick}
            className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#4A5568] hover:text-ochre transition-colors cursor-pointer"
          >
            Sustainability
          </button>
          <a
            href="#"
            className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#4A5568] hover:text-ochre transition-colors cursor-pointer"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#4A5568] hover:text-ochre transition-colors cursor-pointer"
          >
            Terms of Service
          </a>
        </nav>

      </div>
    </footer>
  );
}
