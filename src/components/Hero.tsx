import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, MapPin, Search } from 'lucide-react';

interface HeroProps {
  dates: { checkIn: string; checkOut: string };
  setDates: (dates: { checkIn: string; checkOut: string }) => void;
}

export const Hero = ({ dates, setDates }: HeroProps) => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic Live Wallpaper Effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920"
          className="w-full h-full object-cover"
          alt="Luxury Hotel"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block text-white/80 uppercase tracking-[0.3em] text-sm mb-4 font-medium">
            Discover Extraordinary Hospitality
          </span>
          <h1 className="text-5xl md:text-8xl font-serif text-white leading-tight mb-8">
            Your Sanctuary <br />
            <span className="italic">of Pure Luxury</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-2xl flex flex-col md:flex-row items-center gap-4"
        >
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white/10 rounded-xl border border-white/10 w-full relative">
            <Calendar className="text-white/60 w-5 h-5" />
            <div className="text-left w-full">
              <p className="text-[10px] text-white/50 uppercase font-bold tracking-widest leading-none mb-1">Check In</p>
              <input 
                type="date"
                className="bg-transparent text-white text-sm font-medium outline-none w-full [color-scheme:dark]"
                value={dates.checkIn}
                onChange={(e) => setDates({ ...dates, checkIn: e.target.value })}
              />
            </div>
          </div>
          
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white/10 rounded-xl border border-white/10 w-full relative">
            <Calendar className="text-white/60 w-5 h-5" />
            <div className="text-left w-full">
              <p className="text-[10px] text-white/50 uppercase font-bold tracking-widest leading-none mb-1">Check Out</p>
              <input 
                type="date"
                className="bg-transparent text-white text-sm font-medium outline-none w-full [color-scheme:dark]"
                value={dates.checkOut}
                onChange={(e) => setDates({ ...dates, checkOut: e.target.value })}
              />
            </div>
          </div>

          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white/10 rounded-xl border border-white/10 w-full">
            <Users className="text-white/60 w-5 h-5" />
            <div className="text-left">
              <p className="text-[10px] text-white/50 uppercase font-bold tracking-widest leading-none mb-1">Guests</p>
              <select className="bg-transparent text-white text-sm font-medium outline-none appearance-none cursor-pointer">
                <option value="2-1" className="bg-slate-900">2 Adults, 1 Child</option>
                <option value="2-0" className="bg-slate-900">2 Adults, No Kids</option>
                <option value="1-0" className="bg-slate-900">1 Adult</option>
                <option value="4-2" className="bg-slate-900">4 Adults, 2 Kids</option>
              </select>
            </div>
          </div>

          <button 
            onClick={() => {
              const element = document.getElementById('rooms');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-100 transition-colors w-full md:w-auto justify-center"
          >
            <Search className="w-5 h-5" />
            Search Rooms
          </button>
        </motion.div>

        <div className="mt-12 flex items-center justify-center gap-8 md:gap-16">
          <div className="flex flex-col items-center">
            <p className="text-white text-2xl font-serif">4.9/5</p>
            <p className="text-white/50 text-[10px] uppercase tracking-widest">Global Rating</p>
          </div>
          <div className="w-[1px] h-8 bg-white/20" />
          <div className="flex flex-col items-center">
            <p className="text-white text-2xl font-serif">24/7</p>
            <p className="text-white/50 text-[10px] uppercase tracking-widest">Guest Support</p>
          </div>
          <div className="w-[1px] h-8 bg-white/20" />
          <div className="flex flex-col items-center">
            <p className="text-white text-2xl font-serif">100%</p>
            <p className="text-white/50 text-[10px] uppercase tracking-widest">Premium Comfort</p>
          </div>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[10px] uppercase tracking-[0.3em]">Explore</span>
        <div className="w-[1px] h-12 bg-white/20" />
      </motion.div>
    </section>
  );
};
