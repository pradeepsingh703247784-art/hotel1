import React from 'react';
import { motion } from 'motion/react';
import { Send, Sparkles, Gift, Zap } from 'lucide-react';
import { useBookings } from '../hooks/useBookings';
import { generateId } from '../lib/utils';

export const InquirySection = () => {
  const { addInquiry } = useBookings();
  const [sent, setSent] = React.useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    addInquiry({
      id: generateId(),
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      subject: formData.get('subject') as string,
      message: formData.get('message') as string,
      createdAt: new Date().toISOString(),
    });
    
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    e.currentTarget.reset();
  };

  const offers = [
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "Honeymoon Escape",
      desc: "3 nights in Azure Suite, private dinner & spa treatment.",
      price: "$1,800"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Business Elite",
      desc: "Complimentary workspace, 24/7 laundry & airport VIP.",
      price: "$1,200"
    },
    {
      icon: <Gift className="w-5 h-5" />,
      title: "Celebration Pack",
      desc: "Champagne on arrival, late checkout & room decoration.",
      price: "$250"
    }
  ];

  return (
    <section id="offers" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-12" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4 block">Special Packages</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-8">
              Tailored Experiences for <br />
              <span className="italic text-white/70">Modern Travelers</span>
            </h2>
            
            <div className="space-y-6 mb-12">
              {offers.map((offer) => (
                <div key={offer.title} className="p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-between group hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white">
                      {offer.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-serif text-white">{offer.title}</h4>
                      <p className="text-sm text-white/40">{offer.desc}</p>
                    </div>
                  </div>
                  <span className="text-white font-bold">{offer.price}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 p-8 bg-amber-500/10 rounded-[32px] border border-amber-500/20">
              <Sparkles className="text-amber-500 w-8 h-8" />
              <div>
                <p className="text-amber-500 font-bold uppercase text-[10px] tracking-widest">Limited Offer</p>
                <p className="text-white/80">Book within 24h to get 15% off any package deal!</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[40px] p-10 shadow-2xl">
            <h3 className="text-3xl font-serif text-slate-900 mb-2">Request a Package</h3>
            <p className="text-slate-500 mb-8">Our concierge team will craft your perfect stay within 24 hours.</p>
            
            {sent ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 p-8 rounded-3xl text-center border border-green-100"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                  <Send className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">Inquiry Sent!</h4>
                <p className="text-green-700/70">We've received your request and will follow up shortly via email.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest px-2">Your Name</label>
                    <input name="name" required type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-slate-900 outline-none transition-all" placeholder="John Wick" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest px-2">Your Email</label>
                    <input name="email" required type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-slate-900 outline-none transition-all" placeholder="john@continental.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest px-2">Interested Package</label>
                  <select name="subject" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-slate-900 outline-none transition-all appearance-none">
                    <option>Honeymoon Escape</option>
                    <option>Business Elite</option>
                    <option>Celebration Pack</option>
                    <option>Custom Experience</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest px-2">Your Message</label>
                  <textarea name="message" rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-slate-900 outline-none transition-all resize-none" placeholder="Tell us about your special occasion..."></textarea>
                </div>
                <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-3">
                  <Send className="w-5 h-5" />
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
