import { motion, AnimatePresence } from 'motion/react';
import { X, Flame, ShieldAlert, Heart, Plus, Check } from 'lucide-react';
import { Product } from '../types';

interface BreadSelectorModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToOrder: (product: Product) => void;
  currency: 'KRW' | 'USD';
  isAdded: boolean;
}

export default function BreadSelectorModal({
  product,
  onClose,
  onAddToOrder,
  currency,
  isAdded
}: BreadSelectorModalProps) {
  if (!product) return null;

  const formatPrice = (priceInKRW: number) => {
    if (currency === 'USD') {
      const usdValue = (priceInKRW / 1200).toFixed(2);
      return `$${usdValue}`;
    }
    return `₩${priceInKRW.toLocaleString()}`;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black pointer-events-auto"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative bg-[#F9F8F6] w-full max-w-2xl border border-charcoal/20 shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]"
        >
          {/* Close Button top-right */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/70 backdrop-blur-sm border border-charcoal/10 rounded-full p-2 text-charcoal hover:bg-white z-20 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left panel: Image Showcase */}
          <div className="w-full md:w-1/2 relative bg-warm-gray min-h-[220px] md:min-h-0">
            <img
              alt={product.nameEn}
              className="w-full h-full object-cover object-center"
              src={product.image}
            />
            {product.isBest && (
              <span className="absolute top-4 left-4 bg-ochre text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1">
                Best Seller
              </span>
            )}
          </div>

          {/* Right panel: Details Scroll container */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              {/* Category, Title, Price */}
              <div>
                <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#C86A3D]">
                  {product.category} Series
                </span>
                <h3 className="font-serif text-3xl font-bold text-charcoal tracking-tight mt-1">
                  {product.nameCn}
                </h3>
                <span className="font-sans text-sm text-slate-grey block tracking-wide mt-0.5">
                  {product.nameEn}
                </span>
                
                <span className="font-sans font-bold text-xl text-charcoal block mt-3">
                  {formatPrice(product.price)}
                </span>
              </div>

              {/* Descriptions & History */}
              <div className="space-y-3">
                <p className="font-sans text-xs text-slate-grey leading-relaxed font-light">
                  {product.longDescription}
                </p>
                {product.history && (
                  <div className="bg-white border-l-2 border-ochre p-3 text-[10.5px] text-slate-grey italic font-sans leading-relaxed">
                    "{product.history}"
                  </div>
                )}
              </div>

              {/* Ingredients & Allergens info */}
              <div className="space-y-3 border-t border-charcoal/10 pt-4">
                {/* Ingredients List */}
                <div>
                  <span className="font-sans text-[9px] uppercase tracking-widest text-slate-grey font-bold block mb-1.5">
                    Main Compositions
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.ingredients.map((ing) => (
                      <span key={ing} className="bg-white px-2 py-1 text-[10px] border border-charcoal/5 text-slate-grey">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Nutritional Summary Panel */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-white p-2.5 border border-charcoal/5 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-ochre shrink-0" />
                    <div>
                      <span className="block text-[8px] uppercase tracking-wider text-slate-grey/70">Calories</span>
                      <span className="font-mono text-xs font-bold text-charcoal">{product.calories} kcal</span>
                    </div>
                  </div>

                  <div className="bg-white p-2.5 border border-charcoal/5 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#4A5568] shrink-0" />
                    <div>
                      <span className="block text-[8px] uppercase tracking-wider text-slate-grey/70">Allergens</span>
                      <span className="font-sans text-[9px] font-bold text-charcoal truncate block max-w-[100px]" title={product.allergens.join(', ')}>
                        {product.allergens.join(', ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct addToOrder Button */}
            <div className="pt-6 border-t border-charcoal/10 mt-6 flex gap-3">
              <button
                onClick={() => onAddToOrder(product)}
                className="w-full bg-charcoal text-white hover:bg-ochre py-3.5 text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Selected / Added to Basket</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Place In My Order</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
