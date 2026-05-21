import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Heart, ShieldAlert, History } from 'lucide-react';

export default function Story() {
  const [selectedMilestone, setSelectedMilestone] = useState<number>(0);

  const milestones = [
    {
      year: '1956',
      title: 'The Flour Miracle',
      description: 'Our founder, Lim Gil-soon, received two bags of relief flour from a Roman Catholic church after surviving the Korean War. Settling in front of Daejeon station, he began drafting the initial dough matching standard bread shapes—vowing to distribute one-third of his breads to the poor and hungry daily.'
    },
    {
      year: '1980',
      title: 'The Fried Soboro Era',
      description: 'Under our second-generation director, Sungsimdang created the first deep-fried streusel soboro. Customers lined up blocks away, prompting them to implement broadcast announcements to manage the massive crowds in front of the oven.'
    },
    {
      year: '1986',
      title: 'A Cultural Icon',
      description: 'Designed the nostalgic Pantaloons Leek Bun, perfectly combining traditional savory steamed bun fillings with golden baked dough wraps. Embraced as standard Daejeon cultural goods.'
    },
    {
      year: 'Present',
      title: 'Michelin Green & Sharing Philosophy',
      description: 'Voted a premier cultural landmark by the Michelin Guide, but we remain absolutely true to our founder’s roots: every single day, all unsold remaining breads are dispatched to regional shelters, nurseries, and elderly homes.'
    }
  ];

  return (
    <section id="story" className="bg-charcoal text-off-white py-24 relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-grey/10 mix-blend-overlay pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Philosophical Title */}
          <div className="lg:col-span-5">
            <span className="font-sans text-[10px] uppercase tracking-widest text-[#E5E5E1] font-bold mb-4 block">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-off-white font-light uppercase tracking-tight mb-8 leading-none">
              Modern Heritage <br/> & Solidarity
            </h2>
            <div className="w-20 h-[2px] bg-ochre mb-8"></div>
            
            <p className="font-sans text-sm md:text-base text-[#D0CFCB] font-light leading-relaxed mb-8">
              "We make bread out of a vowing promise of solidarity." At Sungsimdang, backing up local society has always been our core motivation. We treat organic baking as a vessel of human love.
            </p>

            {/* Micro Badges */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              <div className="flex flex-col items-center text-center p-3 bg-white/5 border border-white/5 rounded-sm">
                <Heart className="w-5 h-5 text-ochre mb-2" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-white">Ethical Sharing</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 bg-white/5 border border-white/5 rounded-sm">
                <Award className="w-5 h-5 text-ochre mb-2" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-white">Michelin Starred</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 bg-white/5 border border-white/5 rounded-sm">
                <History className="w-5 h-5 text-ochre mb-2" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-white">70-Year Craft</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive History Timeline */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 p-8 md:p-12">
            <h3 className="font-serif text-2xl text-off-white mb-8 tracking-wide font-normal flex items-center gap-2">
              <span>Historical Milestones</span>
              <span className="text-ochre">/</span>
              <span className="font-sans text-xs uppercase tracking-widest font-bold font-mono">1956 - Pres.</span>
            </h3>

            {/* Timeline selector */}
            <div className="flex gap-4 border-b border-white/10 pb-6 mb-8 overflow-x-auto scrollbar-none">
              {milestones.map((ms, index) => (
                <button
                  key={ms.year}
                  onClick={() => setSelectedMilestone(index)}
                  className={`px-4 py-2 text-xs font-bold font-sans uppercase tracking-widest border border-solid transition-all whitespace-nowrap cursor-pointer ${
                    selectedMilestone === index
                      ? 'bg-ochre border-ochre text-white'
                      : 'border-white/15 text-white/65 hover:text-white hover:border-white/30'
                  }`}
                >
                  {ms.year}
                </button>
              ))}
            </div>

            {/* Milestone detail box */}
            <div className="min-h-[220px] flex flex-col justify-between">
              <motion.div
                key={selectedMilestone}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h4 className="font-serif text-2xl text-white font-medium mb-3">
                  {milestones[selectedMilestone].title}
                </h4>
                <p className="font-sans text-xs text-[#E5E5E1] font-light leading-relaxed mb-6">
                  {milestones[selectedMilestone].description}
                </p>
              </motion.div>
              
              <div className="font-sans text-[10px] text-white/40 tracking-[0.2em] uppercase border-t border-white/5 pt-4">
                "성심당 - 聖心堂 : Holy Mind, Safe Bread"
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
