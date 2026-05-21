import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Eye, Check } from 'lucide-react';
import { Product } from '../types';

interface SignatureSelectionProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToOrder: (product: Product) => void;
  currency: 'KRW' | 'USD';
  addedProductIds: string[];
}

export default function SignatureSelection({
  products,
  onProductClick,
  onAddToOrder,
  currency,
  addedProductIds
}: SignatureSelectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'soboro' | 'bread' | 'cake' | 'pastry'>('all');

  const formatPrice = (priceInKRW: number) => {
    if (currency === 'USD') {
      const usdValue = (priceInKRW / 1200).toFixed(2);
      return `$${usdValue}`;
    }
    return `₩${priceInKRW.toLocaleString()}`;
  };

  const categories: { code: typeof activeCategory; label: string }[] = [
    { code: 'all', label: 'All Creations' },
    { code: 'soboro', label: 'Soboro' },
    { code: 'bread', label: 'Artisan Bread' },
    { code: 'pastry', label: 'Pastries' },
    { code: 'cake', label: 'Desserts & Cakes' }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="max-w-7xl mx-auto px-6 md:px-12 py-24 border-t border-charcoal/10 scroll-mt-20">
      {/* Editorial Title Block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 pb-8 border-b border-charcoal">
        <div>
          <span className="font-sans text-[10px] uppercase tracking-widest text-ochre font-bold mb-3 block">
            Craftsmanship
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal font-light leading-none uppercase tracking-tight">
            Signature <br className="hidden md:block"/> Selection
          </h2>
        </div>
        <p className="font-sans text-sm text-slate-grey max-w-sm md:text-right mt-6 md:mt-0 leading-relaxed font-light">
          Our most beloved creations, baked fresh daily with raw organic ingredients and uncompromising ancestral recipes.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 md:gap-4 mb-16 border-b border-charcoal/5 pb-6">
        {categories.map(cat => (
          <button
            key={cat.code}
            onClick={() => setActiveCategory(cat.code)}
            className={`px-4 py-2 text-xs uppercase tracking-widest font-bold transition-all duration-300 border cursor-pointer ${
              activeCategory === cat.code
                ? 'border-charcoal bg-charcoal text-white'
                : 'border-transparent text-slate-grey hover:text-charcoal hover:border-charcoal/20 bg-white/40'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid Layout inspired strictly by mockup images */}
      {activeCategory === 'all' ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-stretch">
          {/* Left Column - Vertical Text & Small Image */}
          <div className="col-span-1 md:col-span-3 flex flex-col justify-between">
            <div className="hidden md:block pl-2">
              <h3 className="font-serif text-2xl text-ochre uppercase vertical-text rotate-180 mb-8 font-light select-none tracking-widest leading-none">
                튀김소보로 (BEST)
              </h3>
            </div>
            
            {/* Sliced slice asset card */}
            <div className="border border-charcoal/10 bg-white p-4 flex flex-col group gap-4 relative overflow-hidden">
              <div className="aspect-[4/5] md:aspect-square overflow-hidden bg-warm-gray">
                <img
                  alt="Minimalist sliced bread slate selection"
                  className="w-full h-full object-cover grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTHVU1d9nEfYp1ddFfA0n5OgbeyNfA5uFG3L1SaCaPdpXe1ar-6BXHXuDb19xJGcUrpvVAuLPUC7AK3B3kbWD56ZOvSsKPs-YHhCnI3DdSa3Sx0f4u-F8TB5B9UPaOnJtwAKSUDorC1--JsJjzhMeI7-wO0bxOP-Jdzfp0B9-gowJ5qN-6AZxo4mlbE9N2Dy4yHhZSKH61wqxCXqnl-uI0kiH01WoAWg2tVEzco24IcyNXV-WBxR7bQS2xHb9xLc1rY3tPue1uh9p6"
                />
              </div>
              <div>
                <span className="font-sans text-[9px] text-slate-grey uppercase tracking-wider block mb-1">
                  Daily Baked
                </span>
                <h4 className="font-serif text-lg font-medium text-charcoal">Artisan Loaves</h4>
                <p className="font-sans text-xs text-slate-grey font-light mt-1">Made with premium wheat flour & wild yeast.</p>
              </div>
            </div>
          </div>

          {/* Center Column - Large Best Seller Hero Image Card with Overlay elements */}
          <div className="col-span-1 md:col-span-6 relative mt-6 md:mt-[-40px]">
            <div className="border border-charcoal/10 p-6 bg-white flex flex-col h-full group justify-between gap-6">
              <div className="aspect-[3/4] overflow-hidden bg-warm-gray relative">
                <img
                  alt="Avant-garde Pastries"
                  className="w-full h-full object-cover object-center scale-102 group-hover:scale-100 transition-transform duration-1000"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuALb1swGjusZZXH-p_LETgqUdB7mPxKCduvNOZT-JkVe0hTtDkB7T8Tl--G7iSgiWLhLGBo7azGqlGfs_wZ2tefTsWk0KS9qhrncSjVDTD1QKJTHQlXZtr49baMG1DEzuRnPX4On5PbfTQNn18BdxjYXy7Z7eKDPDcVR5c4u8Syni53dpR_EFdN-nt_MCsm-3qTNs4f1rdcrazEcCLvAK303Iylqb44I-gg84cNigeNq0rqLWEKDZKIMUrddGhyCu0KgHMjw_1Y0lii"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6 justify-center">
                  <button 
                    onClick={() => onProductClick(products[0])}
                    className="bg-white text-charcoal border border-charcoal hover:bg-charcoal hover:text-white px-5 py-3 text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Ingredients</span>
                  </button>
                </div>
              </div>

              {/* Overlapping information flag from Mockup */}
              <div className="bg-white border border-charcoal/10 p-6 md:p-8 max-w-[340px] shadow-sm flex flex-col">
                <span className="inline-block bg-ochre text-white text-[9px] font-bold px-2.5 py-1 tracking-widest uppercase mb-4 w-fit">
                  Best Seller
                </span>
                <span className="text-xs font-medium text-slate-grey mb-1">Since 1980</span>
                <h3 className="font-serif text-2xl font-semibold text-charcoal tracking-tight mb-2 flex items-center justify-between">
                  <span>튀김소보로</span>
                  <span className="text-sm font-sans font-bold text-ochre">{formatPrice(1800)}</span>
                </h3>
                <p className="font-sans text-xs text-slate-grey font-light leading-relaxed mb-4">
                  The legendary crunchy Red Bean streusel bun registered as Korean culinary master heritage.
                </p>
                <div className="flex gap-2.5">
                  <button
                    onClick={() => onAddToOrder(products[0])}
                    className="flex-1 bg-charcoal text-white hover:bg-ochre py-3 text-[10px] font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {addedProductIds.includes(products[0].id) ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add To Order</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Beautiful Discover CTA & Additional Product Card */}
          <div className="col-span-1 md:col-span-3 flex flex-col justify-between gap-8 mt-6 md:mt-0">
            {/* Secondary Signature: Pantaloons Chives */}
            <div className="border border-charcoal/10 bg-white p-5 flex flex-col group justify-between gap-4">
              <div className="aspect-square overflow-hidden bg-warm-gray relative">
                <img
                  alt="Nostalgic Pantaloons Leek"
                  className="w-full h-full object-cover scale-100 group-hover:scale-102 transition-transform duration-700 pointer-events-none"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTHVU1d9nEfYp1ddFfA0n5OgbeyNfA5uFG3L1SaCaPdpXe1ar-6BXHXuDb19xJGcUrpvVAuLPUC7AK3B3kbWD56ZOvSsKPs-YHhCnI3DdSa3Sx0f4u-F8TB5B9UPaOnJtwAKSUDorC1--JsJjzhMeI7-wO0bxOP-Jdzfp0B9-gowJ5qN-6AZxo4mlbE9N2Dy4yHhZSKH61wqxCXqnl-uI0kiH01WoAWg2tVEzco24IcyNXV-WBxR7bQS2xHb9xLc1rY3tPue1uh9p6"
                />
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-widest text-ochre font-bold mb-1">Comfort Favorite</span>
                <h3 className="font-serif text-lg font-bold text-charcoal">{products[1]?.nameCn || '판타롱부추빵'}</h3>
                <p className="font-sans text-xs text-slate-grey font-light line-clamp-2 mt-1 mb-3">
                  Savory chives & boiled egg bun carrying pleasant retro flavors since 1986.
                </p>
                <div className="flex items-center justify-between border-t border-charcoal/5 pt-3">
                  <span className="font-sans font-bold text-xs text-charcoal">{formatPrice(products[1]?.price || 2000)}</span>
                  <button 
                    onClick={() => onProductClick(products[1])}
                    className="text-[10px] font-bold uppercase tracking-widest text-charcoal hover:text-ochre transition-all cursor-pointer underline underline-offset-4"
                  >
                    View Recipe
                  </button>
                </div>
              </div>
            </div>

            {/* Discover More CTA - exactly as specified in design and mockups */}
            <div className="bg-charcoal p-10 text-center relative overflow-hidden group hover:bg-ochre transition-all duration-500 flex flex-col justify-center items-center gap-6 border border-charcoal h-[250px]">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
              <h3 className="font-serif text-2xl text-white uppercase tracking-wider relative z-10 font-normal leading-tight">
                Discover<br/>More
              </h3>
              <button 
                onClick={() => setActiveCategory('bread')}
                className="bg-transparent text-white font-sans text-xs font-bold uppercase py-2.5 px-4 border-b-2 border-white hover:text-charcoal hover:border-charcoal transition-all relative z-10 tracking-widest cursor-pointer"
              >
                View Full Menu
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Expanded Filtered Catalog Grid with nice animation */
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group border border-charcoal/10 bg-white p-5 flex flex-col justify-between hover:border-charcoal/30 transition-all duration-300"
              >
                <div>
                  <div className="aspect-square bg-warm-gray overflow-hidden relative mb-5">
                    <img
                      alt={product.nameEn}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                      src={product.image}
                    />
                    {product.isBest && (
                      <span className="absolute top-4 left-4 bg-ochre text-white text-[8px] font-bold uppercase tracking-widest px-2 py-0.5">
                        Best Seller
                      </span>
                    )}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        onClick={() => onProductClick(product)}
                        className="bg-white text-charcoal px-4 py-2 uppercase text-[10px] tracking-widest font-bold border border-charcoal hover:bg-charcoal hover:text-white transition-all cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                  
                  <span className="text-[10px] uppercase font-semibold text-slate-grey tracking-wider block mb-1">
                    {product.category}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                    {product.nameCn}
                  </h3>
                  <p className="font-sans text-xs text-slate-grey leading-relaxed font-light line-clamp-2 mb-4">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-charcoal/5 pt-4 mt-auto">
                  <span className="font-sans font-bold text-sm text-charcoal">
                    {formatPrice(product.price)}
                  </span>
                  
                  <button
                    onClick={() => onAddToOrder(product)}
                    className="bg-charcoal text-white hover:bg-ochre px-4 py-2 uppercase text-[9px] tracking-widest font-bold transition-all cursor-pointer flex items-center gap-1"
                  >
                    {addedProductIds.includes(product.id) ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3 h-3" />
                        <span>Add</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
