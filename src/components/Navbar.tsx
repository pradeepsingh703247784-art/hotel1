import React from 'react';
import { motion } from 'motion/react';
import { Hotel, LayoutDashboard, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  activeView: 'landing' | 'dashboard';
  onViewChange: (view: 'landing' | 'dashboard') => void;
}

export const Navbar = ({ activeView, onViewChange }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onViewChange('landing')}
        >
          <Hotel className={cn("w-8 h-8", isScrolled ? "text-slate-900" : "text-white")} />
          <span className={cn(
            "text-2xl font-serif tracking-tight",
            isScrolled ? "text-slate-900" : "text-white"
          )}>
            LuxeStay
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Rooms', 'Gallery', 'Reviews', 'Offers'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={cn(
                "text-sm font-medium tracking-wide uppercase transition-colors hover:opacity-70",
                isScrolled ? "text-slate-600" : "text-white/90"
              )}
            >
              {item}
            </a>
          ))}
          <button
            onClick={() => onViewChange(activeView === 'landing' ? 'dashboard' : 'landing')}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
              isScrolled 
                ? "bg-slate-900 text-white hover:bg-slate-800" 
                : "bg-white/20 backdrop-blur-md text-white hover:bg-white/30"
            )}
          >
            {activeView === 'landing' ? (
              <>
                <LayoutDashboard className="w-4 h-4" />
                Management
              </>
            ) : (
              "Back to Site"
            )}
          </button>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="text-slate-900" /> : <Menu className={isScrolled ? "text-slate-900" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-t p-6 shadow-xl flex flex-col gap-4 md:hidden"
        >
          {['Rooms', 'Gallery', 'Reviews', 'Offers'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-serif text-slate-800"
            >
              {item}
            </a>
          ))}
          <button
            onClick={() => {
              onViewChange(activeView === 'landing' ? 'dashboard' : 'landing');
              setIsMobileMenuOpen(false);
            }}
            className="w-full bg-slate-900 text-white py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <LayoutDashboard className="w-5 h-5" />
            {activeView === 'landing' ? "Management Dashboard" : "Back to Site"}
          </button>
        </motion.div>
      )}
    </nav>
  );
};
