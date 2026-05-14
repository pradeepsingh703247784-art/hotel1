import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { Booking } from '../types';

interface AnalyticsProps {
  bookings: Booking[];
}

export const Analytics = ({ bookings }: AnalyticsProps) => {
  // Process data for charts
  const monthlyRevenue = bookings.reduce((acc: any[], booking) => {
    const month = new Date(booking.createdAt).toLocaleDateString('en-US', { month: 'short' });
    const existing = acc.find(item => item.name === month);
    if (existing) {
      existing.revenue += booking.totalAmount;
      existing.bookings += 1;
    } else {
      acc.push({ name: month, revenue: booking.totalAmount, bookings: 1 });
    }
    return acc;
  }, []).sort((a, b) => new Date(`2024 ${a.name}`).getTime() - new Date(`2024 ${b.name}`).getTime());

  const roomTypeDistribution = bookings.reduce((acc: any[], booking) => {
    const existing = acc.find(item => item.name === booking.roomType);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: booking.roomType, value: 1 });
    }
    return acc;
  }, []);

  const COLORS = ['#0f172a', '#334155', '#64748b', '#94a3b8'];

  const stats = [
    { label: 'Total Revenue', value: `$${bookings.reduce((sum, b) => sum + b.totalAmount, 0).toLocaleString()}`, change: '+12.5%' },
    { label: 'Total Bookings', value: bookings.length, change: '+5.2%' },
    { label: 'Avg. Stay Duration', value: '4.2 Nights', change: '-2.1%' },
    { label: 'Occupancy Rate', value: '84%', change: '+3.4%' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
          >
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">{stat.label}</p>
            <h4 className="text-3xl font-serif text-slate-900 mb-2">{stat.value}</h4>
            <span className={stat.change.startsWith('+') ? "text-green-500 text-xs font-bold" : "text-red-400 text-xs font-bold"}>
              {stat.change} <span className="text-slate-300 font-normal">vs last month</span>
            </span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 md:p-10 rounded-[32px] md:rounded-[40px] border border-slate-100 shadow-sm">
          <h3 className="text-xl md:text-2xl font-serif text-slate-900 mb-8">Revenue Matrix</h3>
          <div className="h-[250px] md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} hide={window.innerWidth < 768} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#0f172a" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 md:p-10 rounded-[32px] md:rounded-[40px] border border-slate-100 shadow-sm">
          <h3 className="text-xl md:text-2xl font-serif text-slate-900 mb-8">Room Performance</h3>
          <div className="h-[250px] md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roomTypeDistribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} hide={window.innerWidth < 768} />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#0f172a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
