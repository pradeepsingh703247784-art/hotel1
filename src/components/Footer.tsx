import { Hotel, Mail, MapPin, Phone, Instagram, Music, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <Hotel className="w-8 h-8 text-slate-900" />
              <span className="text-2xl font-serif text-slate-900">LuxeStay</span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-xs mb-8">
              Crafting unforgettable moments since 1994. Experience the height of Balinese hospitality combined with modern luxury.
            </p>
            <div className="flex gap-4">
              {[Instagram, Music, Facebook].map((Icon, idx) => (
                <div key={idx} className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-900 cursor-pointer transition-all">
                  <Icon className="w-4 h-4" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-8">Explore</h4>
            <ul className="space-y-4">
              {[
                { label: 'Rooms & Suites', href: '#rooms' },
                { label: 'Offers & Packages', href: '#offers' },
                { label: 'Visual Gallery', href: '#gallery' },
                { label: 'Guest Reviews', href: '#reviews' },
              ].map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-800 hover:text-slate-900 hover:underline decoration-slate-900 underline-offset-8 transition-all">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-8">Contact</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <span className="text-slate-600">Jl. Pantai Kedonganan No. 888, Kuta, Bali 80361</span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <span className="text-slate-600">+62 361 123 4567</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <span className="text-slate-600">hello@luxestaybali.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-8">Newsletter</h4>
            <p className="text-slate-500 text-sm mb-6">Receive curated travel inspiration and exclusive member offers.</p>
            <div className="flex bg-white p-2 border border-slate-200 rounded-2xl">
              <input type="email" placeholder="Your email" className="bg-transparent flex-1 px-4 py-2 outline-none text-slate-800" />
              <button className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-slate-800 transition-all">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm">© 2024 LuxeStay Hotel Group. All rights reserved.</p>
          <div className="flex gap-8">
            {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map(link => (
              <a key={link} href="#" className="text-[10px] uppercase font-bold text-slate-400 hover:text-slate-600 tracking-widest transition-all">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
