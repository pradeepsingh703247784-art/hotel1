import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Wifi, Coffee, Wind, Tv, Hotel } from 'lucide-react';
import { ROOMS } from '../constants';
import { Room } from '../types';

interface RoomsProps {
  onBookNow: (room: Room) => void;
}

export const Rooms = ({ onBookNow }: RoomsProps) => {
  return (
    <section id="rooms" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-slate-400 uppercase tracking-widest text-xs font-bold mb-4 block">Our Accommodation</span>
            <h2 className="text-4xl md:text-6xl font-serif text-slate-900 leading-tight">
              Curated Spaces for <br />
              <span className="italic font-light">Ultimate Serenity</span>
            </h2>
          </div>
          <p className="text-slate-500 max-w-md text-lg">
            Each room is designed with the perfect balance of luxury and comfort, featuring local artistry and global standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {ROOMS.map((room, idx) => (
            <motion.div 
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() => onBookNow(room)}
            >
              <div className="relative overflow-hidden rounded-[32px] aspect-[4/3] mb-6">
                <img 
                  src={room.image} 
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 right-6">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-sm font-bold text-slate-900 shadow-xl">
                    ${room.price} <span className="text-[10px] uppercase font-normal text-slate-400">/ night</span>
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-serif text-slate-900 mb-2 group-hover:text-slate-600 transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-slate-500 mb-6 max-w-sm">{room.description}</p>
                  
                  <div className="flex gap-4">
                    {room.amenities.slice(0, 4).map((amenity) => (
                      <div key={amenity} className="flex flex-col items-center gap-1">
                        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all">
                          {amenity === 'Free WiFi' && <Wifi className="w-4 h-4" />}
                          {amenity === 'Mini Bar' && <Coffee className="w-4 h-4" />}
                          {amenity === 'Smart TV' && <Tv className="w-4 h-4" />}
                          {amenity === 'Private Pool' && <Wind className="w-4 h-4" />}
                          {!['Free WiFi', 'Mini Bar', 'Smart TV', 'Private Pool'].includes(amenity) && <Hotel className="w-4 h-4" />}
                        </div>
                        <span className="text-[9px] uppercase tracking-tighter text-slate-400 font-bold">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
