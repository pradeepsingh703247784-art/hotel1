import React from 'react';
import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { REVIEWS } from '../constants';

export const Reviews = () => {
  const [index, setIndex] = React.useState(0);

  const next = () => setIndex((prev) => (prev + 1) % REVIEWS.length);
  const prev = () => setIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);

  return (
    <section id="reviews" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold mb-6 rounded">
              Guest Impressions
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-slate-900 leading-tight mb-8">
              Hear from our <br />
              <span className="italic font-light">Global Guests</span>
            </h2>
            
            <div className="flex items-center gap-4 mb-12">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-lg font-medium text-slate-900">4.9 out of 5</span>
              <span className="text-slate-400">|</span>
              <span className="text-slate-400">2,400+ Trusted Reviews</span>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={prev}
                className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all group"
              >
                <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={next}
                className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all group"
              >
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="relative">
            <Quote className="absolute -top-10 -left-10 w-24 h-24 text-slate-200 z-0" />
            <div className="relative z-10">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white p-12 rounded-[40px] shadow-2xl shadow-slate-200/50"
              >
                <div className="flex items-center gap-4 mb-8">
                  <img 
                    src={REVIEWS[index].avatar} 
                    alt={REVIEWS[index].author}
                    className="w-16 h-16 rounded-full object-cover border-4 border-slate-100"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xl font-serif text-slate-900">{REVIEWS[index].author}</h4>
                    <p className="text-sm text-slate-400">Visited in {new Date(REVIEWS[index].date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                  </div>
                </div>
                <p className="text-2xl font-serif text-slate-700 leading-relaxed italic">
                  "{REVIEWS[index].comment}"
                </p>
                <div className="mt-8 flex gap-1">
                  {Array.from({ length: REVIEWS[index].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
