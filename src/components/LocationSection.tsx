import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, Clock, Plane, Train, Bus } from 'lucide-react';

export default function LocationSection() {
  const [showDirections, setShowDirections] = useState(false);

  return (
    <section id="location" className="max-w-7xl mx-auto px-6 md:px-12 py-24 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Location details and guide */}
        <div className="lg:col-span-5 flex flex-col items-start pr-0 lg:pr-8">
          <span className="font-sans text-[10px] uppercase tracking-widest text-[#C86A3D] font-bold mb-3 block">
            Daejeon Headquarters
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal font-light leading-none uppercase tracking-tight mb-10">
            Visit Our <br/> Bakery
          </h2>

          <div className="space-y-8 mb-12 w-full">
            {/* Address */}
            <div className="flex gap-4 items-start pb-6 border-b border-charcoal/5">
              <MapPin className="w-5 h-5 text-ochre mt-0.5" />
              <div>
                <span className="block font-sans text-[10px] uppercase tracking-widest text-slate-grey font-bold mb-1">
                  Address
                </span>
                <p className="font-serif text-lg text-charcoal leading-relaxed">
                  15 Eunhaengdong-gil, Jung-gu, <br />
                  Daejeon, South Korea
                </p>
              </div>
            </div>

            {/* Operating hours */}
            <div className="flex gap-4 items-start pb-6 border-b border-charcoal/5">
              <Clock className="w-5 h-5 text-ochre mt-0.5" />
              <div>
                <span className="block font-sans text-[10px] uppercase tracking-widest text-slate-grey font-bold mb-1">
                  Hours
                </span>
                <p className="font-serif text-lg text-charcoal leading-relaxed">
                  Monday – Sunday <br />
                  08:00 AM – 10:00 PM <span className="text-xs bg-ochre/15 text-ochre px-1.5 py-0.5 font-sans font-bold uppercase rounded-sm ml-1.5">Open Daily</span>
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowDirections(!showDirections)}
            className="group bg-transparent text-charcoal font-sans text-xs font-bold uppercase px-0 py-4 border-b-2 border-charcoal hover:text-ochre hover:border-ochre transition-all flex items-center gap-4 tracking-widest cursor-pointer"
          >
            <span>{showDirections ? 'Hide Guide' : 'Get Directions'}</span>
            <Navigation className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Right Column: Stylized map display */}
        <div className="lg:col-span-7 w-full">
          <div className="aspect-[4/5] md:aspect-[4/3] bg-warm-gray relative overflow-hidden border border-charcoal/10 grayscale hover:grayscale-0 transition-all duration-700">
            <img
              alt="Daejeon city minimal map illustration"
              className="w-full h-full object-cover object-center scale-100 duration-1000"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGK4d9CCgqo02nq9_eFWP_nOSLAPpl1b9FwOHLfvw6oD1J4AhyJQuWNwJtGNOzPAfR8ySb761mCe9_QEIr7RaRdSTZNSgpYt1_aLeGQbn1LjJnhXjyCwDPN6IjUuQcQ0nqwKS1_BdMvoRO6BVSdFDFwZSGZc0Bley0ZhTd4-lPvOQkWTcZvtQwyTAgWZf8gCR-Ff8FFOLAKfLbslxp2ucjZ34BXzfdlfpvo4WuEVOrg5G-DPK0_Sb8y08xRTmS4NeDxaWCIkwnIu_-"
            />
            
            {/* Simulated target coordinate pin exactly like Mockup */}
            <div className="absolute top-[48%] left-[53%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="relative flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ochre opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-ochre"></span>
              </span>
              <div className="bg-charcoal text-white text-[9px] font-bold uppercase px-2 py-1 mt-1 font-sans border border-white/20 shadow-lg tracking-wider">
                Sungsimdang HQ
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Interactive transportation directions guide drawer */}
      <AnimatePresence>
        {showDirections && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border border-charcoal/10 bg-white p-6 md:p-8 mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden"
          >
            {/* Travel by Train/KTX */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-ochre">
                <Train className="w-5 h-5" />
                <h4 className="font-serif text-base font-bold text-charcoal">From Daejeon Station</h4>
              </div>
              <p className="font-sans text-xs text-slate-grey font-light leading-relaxed">
                Walk out Section 1 of Daejeon Station. Head straight along Jungang-ro for 10 minutes, or hop onto the Subway and drop off at <strong className="font-semibold text-charcoal">Jungangno Station (Exit 2)</strong>. We are a 3-minute stroll down the sidewalk.
              </p>
            </div>

            {/* Travel by Bus */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-ochre">
                <Bus className="w-5 h-5" />
                <h4 className="font-serif text-base font-bold text-charcoal">From Express Bus Terminal</h4>
              </div>
              <p className="font-sans text-xs text-slate-grey font-light leading-relaxed">
                Board Main Bus 201, 501, or 601 and drop off at <strong className="font-semibold text-charcoal">Eunhaeng-dong Bus Stop</strong>. Our pastry house is right behind the main intersection plaza.
              </p>
            </div>

            {/* Traveler Tips */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-ochre">
                <Plane className="w-5 h-5" />
                <h4 className="font-serif text-base font-bold text-charcoal">Bread Lovers’ Tip</h4>
              </div>
              <p className="font-sans text-xs text-slate-grey font-light leading-relaxed">
                Lines are usually shortest between 08:30 AM – 10:00 AM. If purchasing Fried Soboro to take out of town, we highly recommend keeping the box unsealed so the steam escapes, keeping the streusel shell crispy!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
