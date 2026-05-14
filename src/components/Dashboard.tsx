import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, Users, Calendar, 
  MessageSquare, Bell, Settings, Search, SearchIcon, ArrowLeft 
} from 'lucide-react';
import { useBookings } from '../hooks/useBookings';
import { Analytics } from './Analytics';
import { HistoryTable } from './HistoryTable';

interface DashboardProps {
  onViewChange?: (view: 'landing' | 'dashboard') => void;
}

export const Dashboard = ({ onViewChange }: DashboardProps) => {
  const { bookings, inquiries, deleteBooking } = useBookings();
  const [activeTab, setActiveTab] = React.useState<'analytics' | 'history' | 'inquiries'>('analytics');

  return (
    <div className="flex h-screen bg-slate-50 pt-20">
      {/* Sidebar navigation */}
      <aside className="w-64 border-r border-slate-100 bg-white p-6 hidden lg:flex flex-col">
        <div className="space-y-2 flex-1">
          <button 
            onClick={() => onViewChange?.('landing')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-900 border border-slate-100 mb-6 hover:bg-slate-50 transition-all group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Operations</p>
          {[
            { id: 'analytics', icon: <LayoutDashboard className="w-4 h-4" />, label: 'Analytics' },
            { id: 'history', icon: <Calendar className="w-4 h-4" />, label: 'Booking Inventory' },
            { id: 'inquiries', icon: <MessageSquare className="w-4 h-4" />, label: 'Package Inquiries' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id 
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20" 
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        <div className="pt-6 border-t border-slate-100 space-y-4">
          <div className="flex items-center gap-3 px-4 py-2 opacity-50 bg-slate-50 rounded-xl cursor-not-allowed">
            <Settings className="w-4 h-4" />
            <span className="text-sm font-medium">Hotel Config</span>
          </div>
          <div className="flex items-center gap-4 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs uppercase">
              Admin
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-slate-900 truncate">LuxeStay Concierge</p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Verified Access</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-4 md:p-10">
        <div className="max-w-6xl mx-auto">
          {/* Mobile Tab Switcher */}
          <div className="lg:hidden flex bg-white p-1 rounded-2xl border border-slate-200 mb-8 sticky top-0 z-10 shadow-sm overflow-x-auto no-scrollbar">
            {[
              { id: 'analytics', icon: <LayoutDashboard className="w-4 h-4" />, label: 'Analytics' },
              { id: 'history', icon: <Calendar className="w-4 h-4" />, label: 'Bookings' },
              { id: 'inquiries', icon: <MessageSquare className="w-4 h-4" />, label: 'Messages' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeTab === item.id 
                    ? "bg-slate-900 text-white" 
                    : "text-slate-500"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          <header className="flex flex-col md:flex-row md:justify-between md:items-end mb-10 gap-4">
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => onViewChange?.('landing')}
                className="lg:hidden flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-widest hover:text-slate-900 transition-colors w-fit"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </button>
              <div>
                <h1 className="text-3xl md:text-4xl font-serif text-slate-900 mb-2">Management Center</h1>
                <p className="text-slate-400 text-sm md:text-base">Real-time oversight of your hospitality operations.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-white transition-colors cursor-pointer relative">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </div>
            </div>
          </header>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === 'analytics' && <Analytics bookings={bookings} />}
            {activeTab === 'history' && <HistoryTable bookings={bookings} onDelete={deleteBooking} />}
            {activeTab === 'inquiries' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {inquiries.length > 0 ? inquiries.map((inquiry) => (
                  <div key={inquiry.id} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative group overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] uppercase font-bold text-amber-500 bg-amber-50 px-3 py-1 rounded-full">New Message</span>
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-full bg-slate-900/5 flex items-center justify-center text-slate-900 font-serif text-xl uppercase">
                        {inquiry.name[0]}
                      </div>
                      <div>
                        <h4 className="font-serif text-xl font-bold">{inquiry.name}</h4>
                        <p className="text-xs text-slate-400">{inquiry.email}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest leading-none mb-1">Subject</p>
                        <p className="font-medium text-slate-800">{inquiry.subject}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest leading-none mb-1">Message</p>
                        <p className="text-slate-600 leading-relaxed italic text-sm">"{inquiry.message}"</p>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Recieved {new Date(inquiry.createdAt).toLocaleDateString()}</span>
                      <button className="text-sm font-bold text-slate-900 hover:opacity-50 transition-opacity">Reply Now</button>
                    </div>
                  </div>
                )) : (
                   <div className="col-span-full py-32 text-center bg-white rounded-[40px] border border-dashed border-slate-200">
                      <MessageSquare className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                      <p className="text-slate-400 font-serif italic text-lg">No active inquiries waiting for response.</p>
                   </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};
