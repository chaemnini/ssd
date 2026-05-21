import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Send, Star, MessageSquareQuote } from 'lucide-react';
import { Review } from '../types';

interface TestimonialsProps {
  initialReviews: Review[];
}

export default function Testimonials({ initialReviews }: TestimonialsProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load user reviews from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('sungsimdang_reviews');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Merge initial default reviews with user ones
          const merged = [...initialReviews, ...parsed];
          // Remove duplicates if same id
          const unique = merged.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);
          setReviews(unique);
        }
      } catch (e) {
        console.error('Error parsing reviews from storage:', e);
      }
    }
  }, [initialReviews]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    const newReview: Review = {
      id: `rev-user-${Date.now()}`,
      author: author.trim(),
      content: content.trim(),
      rating,
      date: new Date().toISOString().split('T')[0],
      source: 'Verified Traveler Review'
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);

    // Save user reviews to localStorage
    const savedReviews = updatedReviews.filter(r => r.id.startsWith('rev-user-'));
    localStorage.setItem('sungsimdang_reviews', JSON.stringify(savedReviews));

    setAuthor('');
    setContent('');
    setRating(5);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
  };

  return (
    <section id="reviews" className="bg-[#FAF9F5] py-24 border-t border-b border-charcoal/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Quote Header */}
        <div className="flex flex-col items-center text-center justify-center mb-16">
          <span className="text-4xl lg:text-5xl font-serif text-ochre/25 font-bold leading-none select-none">
            99
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-light uppercase tracking-wide mt-2">
            Praise & Accolades
          </h2>
          <div className="w-12 h-[1px] bg-charcoal/30 mt-4"></div>
        </div>

        {/* Editorial Columns exactly like mockup's horizontal alignment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          {reviews.slice(0, 3).map((rev) => (
            <div key={rev.id} className="flex flex-col items-center text-center px-4">
              <p className="font-sans text-sm md:text-base italic text-slate-grey font-light leading-relaxed mb-6">
                "{rev.content}"
              </p>
              <div className="w-10 h-[1px] bg-warm-gray mb-4"></div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#C86A3D] font-bold">
                - {rev.source}
              </span>
              <span className="font-sans text-[9px] text-slate-grey mt-1 opacity-70">
                {rev.author}
              </span>
            </div>
          ))}
        </div>

        {/* Dynamic Guest Log & Feedback Form */}
        <div className="border border-charcoal/10 bg-white p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Guest message submission */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-ochre font-bold mb-3 block">
                Visitor Book
              </span>
              <h3 className="font-serif text-2xl text-charcoal mb-4">
                Leave a community note
              </h3>
              <p className="font-sans text-xs text-slate-grey font-light leading-relaxed mb-6">
                Did you visit our main Daejeon store? Tell us about your journey, which signature bread stolen your heart, or leave a warm greeting.
              </p>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-5">
              <div className="flex flex-col">
                <label className="font-sans text-[9px] uppercase tracking-widest text-slate-grey font-bold mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hannah Lee"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="px-3 py-2.5 bg-[#FAF9F5] border-b border-charcoal/20 focus:border-charcoal outline-none font-sans text-xs transition-colors rounded-none"
                />
              </div>

              <div className="flex flex-col">
                <label className="font-sans text-[9px] uppercase tracking-widest text-slate-grey font-bold mb-1.5">
                  Which bread did you love? (Stars)
                </label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 cursor-pointer transition-transform duration-200 active:scale-95"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= rating ? 'fill-ochre text-ochre' : 'text-slate-grey/30'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col">
                <label className="font-sans text-[9px] uppercase tracking-widest text-slate-grey font-bold mb-1.5">
                  Review / Community Message
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe your delicious experience..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="px-3 py-2.5 bg-[#FAF9F5] border-b border-charcoal/20 focus:border-charcoal outline-none font-sans text-xs transition-colors rounded-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-charcoal text-white hover:bg-ochre py-3 text-[10px] font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-4"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Guest Note</span>
              </button>
            </form>
          </div>

          {/* Scrolling guest logs wall */}
          <div className="lg:col-span-7 flex flex-col h-[400px]">
            <span className="font-sans text-[9px] uppercase tracking-widest text-slate-grey font-bold mb-3 block border-b border-charcoal/10 pb-2">
              Recent Visitor Notes ({reviews.length})
            </span>

            <div className="flex-1 overflow-y-auto space-y-4 pr-3 scrollbar-thin scrollbar-thumb-charcoal/15">
              <AnimatePresence initial={false}>
                {reviews.map((rev) => (
                  <motion.div
                    key={rev.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-[#FAF9F5] border border-charcoal/5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-sans text-[11px] font-bold text-charcoal">
                          {rev.author}
                        </span>
                        <div className="flex gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, index) => (
                            <Star key={index} className="w-2.5 h-2.5 fill-ochre text-ochre" />
                          ))}
                        </div>
                      </div>
                      <p className="font-sans text-xs text-slate-grey font-light leading-relaxed">
                        {rev.content}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-charcoal/5 pt-2 mt-4">
                      <span className="font-sans text-[9px] text-slate-grey/65">
                        {rev.source}
                      </span>
                      <span className="font-mono text-[9px] text-[#C86A3D]/80">
                        {rev.date}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Success toast notification */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed bottom-6 right-6 bg-charcoal text-white p-4 z-50 border border-white/20 shadow-xl max-w-sm flex items-center gap-3"
            >
              <MessageSquareQuote className="w-5 h-5 text-ochre" />
              <div>
                <h4 className="font-sans text-xs font-bold uppercase tracking-wider">Note Submitted</h4>
                <p className="font-sans text-[10px] text-white/70">Thank you! Your words have been placed in the Guest Book.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
