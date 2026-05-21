import { motion } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface HeroProps {
  onLearnMoreClick: () => void;
  onExploreProducts: () => void;
}

export default function Hero({ onLearnMoreClick, onExploreProducts }: HeroProps) {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] xl:min-h-[85vh] flex flex-col md:flex-row items-center overflow-hidden max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-0">
      {/* Editorial Content Column */}
      <div className="w-full md:w-5/12 flex flex-col justify-center pr-0 md:pr-12 relative z-10 order-2 md:order-1 mt-12 md:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="font-sans text-xs font-bold tracking-[0.25em] uppercase text-ochre mb-6 block">
            Since 1956
          </span>
          
          <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl text-charcoal font-light leading-[1.05] mb-8 tracking-tight">
            빵은 나의 생명!
            <span className="block mt-2 font-sans text-xl md:text-2xl font-light text-slate-grey tracking-wide">
              Bread is My Life.
            </span>
          </h1>
          
          <div className="w-16 h-[2px] bg-charcoal mb-8"></div>
          
          <p className="font-sans text-base md:text-lg text-slate-grey max-w-md font-light leading-relaxed mb-10">
            Experience the rich tradition and organic craft of Daejeon's finest bakery. Since 1956, blending time-honored flour distribution miracles with modern culinary elegance.
          </p>
          
          <div className="flex flex-wrap gap-4 items-center">
            <button
              onClick={onExploreProducts}
              className="bg-charcoal text-white hover:bg-ochre px-6 py-3.5 text-xs font-bold tracking-widest uppercase transition-all duration-350 cursor-pointer flex items-center gap-2"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            
            <button
              onClick={onLearnMoreClick}
              className="border border-charcoal/20 text-charcoal hover:border-charcoal hover:bg-charcoal/5 px-6 py-3.5 text-xs font-bold tracking-widest uppercase transition-all duration-350 cursor-pointer"
            >
              Our Heritage
            </button>
          </div>
        </motion.div>
      </div>

      {/* Hero Image Column with Ochre Background Block */}
      <div className="w-full md:w-7/12 h-[45vh] md:h-[70vh] xl:h-[75vh] relative order-1 md:order-2 flex items-center justify-center">
        <motion.div 
          className="relative w-full h-full"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {/* Main Hero Photo: Vintage style turning to full color on hover */}
          <div className="w-full h-full overflow-hidden bg-warm-gray border border-charcoal/10 relative z-10 group">
            <img
              alt="Artisan loaves of bread fresh from the kiln"
              className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-[1200ms] cursor-crosshair transform scale-100 duration-1000 group-hover:scale-102"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC4jNua1GiDIGsL2lNcwOJBdPHZjhxC6BqTX2c7DqWk-DrJnlKBab6z0WAI7aYeyVDTjq6VB1zz_Fet5Ay9rq6wcJPkndKhPrbbwqDomoCGJKknPFYD55NAhiwSg4eT-ozSXTt5_bJbV_qPnWmTa6kcj197791pR_PIcmL7LvUP5w1JCwQ0kH7gGRHisPpbUAxSNWUFzvcVs9QZNsieWAsdW5FexV6uKnos3MGWCKTDIRWp6VG5xHZtbPDXef889GAMW53JmKe-PBr"
            />
            
            {/* Elegant overlay card like Image 1 */}
            <div className="absolute top-6 right-6 border border-white/40 bg-black/50 backdrop-blur-sm p-4 text-white max-w-[200px] pointer-events-none md:block hidden">
              <span className="font-serif italic text-xs block mb-1">Authenticity</span>
              <p className="font-sans text-[10px] tracking-wider leading-relaxed opacity-85 uppercase">
                Handcrafted daily in Daejeon, Korea with organic local grain.
              </p>
            </div>
          </div>

          {/* Background Ochre Shape block exactly like layout image 2 */}
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-ochre/80 mix-blend-multiply pointer-events-none z-0"></div>
          <div className="absolute -top-6 -right-6 w-36 h-36 bg-warm-gray/40 pointer-events-none z-0"></div>
        </motion.div>
      </div>

      {/* Decorative center scroll indicator */}
      <div className="absolute bottom-1 right-12 hidden xl:flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
        <span className="font-sans text-[9px] font-bold tracking-[0.3em] uppercase text-slate-grey vertical-text mb-2">
          Scroll Down
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce text-slate-grey" />
      </div>
    </section>
  );
}
