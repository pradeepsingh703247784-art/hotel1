import React from 'react';
import { Hero } from './Hero';
import { Rooms } from './Rooms';
import { Reviews } from './Reviews';
import { InquirySection } from './InquirySection';
import { Room } from '../types';

interface LandingPageProps {
  onBookRoom: (room: Room) => void;
  searchDates: { checkIn: string; checkOut: string };
  setSearchDates: (dates: { checkIn: string; checkOut: string }) => void;
}

export const LandingPage = ({ onBookRoom, searchDates, setSearchDates }: LandingPageProps) => {
  return (
    <main>
      <Hero dates={searchDates} setDates={setSearchDates} />
      <Rooms onBookNow={onBookRoom} />
      <section id="gallery" className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4 block">Our Visual Story</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
              A Glimpse of Paradise
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
             <div className="md:col-span-2 rounded-[32px] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Lobby" referrerPolicy="no-referrer" />
             </div>
             <div className="rounded-[32px] overflow-hidden bg-slate-800">
                <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Pool" referrerPolicy="no-referrer" />
             </div>
             <div className="rounded-[32px] overflow-hidden bg-slate-800">
                <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Spa" referrerPolicy="no-referrer" />
             </div>
             <div className="md:col-span-2 rounded-[32px] overflow-hidden bg-slate-800">
                <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Dining" referrerPolicy="no-referrer" />
             </div>
          </div>
        </div>
      </section>
      <Reviews />
      <InquirySection />
    </main>
  );
};
