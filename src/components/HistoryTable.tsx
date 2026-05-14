import React from 'react';
import { Search, Download, Trash2, Filter, MoreHorizontal } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Booking } from '../types';
import { cn } from '../lib/utils';

interface HistoryTableProps {
  bookings: Booking[];
  onDelete: (id: string) => void;
}

export const HistoryTable = ({ bookings, onDelete }: HistoryTableProps) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filter, setFilter] = React.useState('all');

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.guestName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         b.guestEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         b.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || b.status === filter;
    return matchesSearch && matchesFilter;
  });

  const exportToExcel = () => {
    const data = filteredBookings.map(b => ({
      ID: b.id,
      Guest: b.guestName,
      Email: b.guestEmail,
      Phone: b.guestPhone,
      Room: b.roomType,
      'Check In': b.checkIn,
      'Check Out': b.checkOut,
      'Total Amount': `$${b.totalAmount}`,
      Status: b.status,
      'Date Booked': new Date(b.createdAt).toLocaleDateString()
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Bookings");
    XLSX.writeFile(wb, "LuxeStay_Bookings.xlsx");
  };

  return (
    <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
      <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-2xl font-serif text-slate-900">Booking Inventory</h3>
          <p className="text-slate-400 text-sm">{filteredBookings.length} total entries found</p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <input 
              type="text" 
              placeholder="Search guests or IDs..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-slate-900 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button 
            onClick={exportToExcel}
            className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all text-sm"
          >
            <Download className="w-4 h-4" />
            Export Excel
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-8 py-4 text-[10px] uppercase font-bold text-slate-400 tracking-widest">Booking ID</th>
              <th className="px-8 py-4 text-[10px] uppercase font-bold text-slate-400 tracking-widest">Guest Info</th>
              <th className="px-8 py-4 text-[10px] uppercase font-bold text-slate-400 tracking-widest">Room Type</th>
              <th className="px-8 py-4 text-[10px] uppercase font-bold text-slate-400 tracking-widest">Schedule</th>
              <th className="px-8 py-4 text-[10px] uppercase font-bold text-slate-400 tracking-widest">Status</th>
              <th className="px-8 py-4 text-[10px] uppercase font-bold text-slate-400 tracking-widest">Total</th>
              <th className="px-8 py-4 text-[10px] uppercase font-bold text-slate-400 tracking-widest">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredBookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-8 py-6">
                  <span className="font-mono text-xs text-slate-500 font-bold">{booking.id}</span>
                </td>
                <td className="px-8 py-6">
                  <div>
                    <p className="font-serif text-slate-900">{booking.guestName}</p>
                    <p className="text-xs text-slate-400">{booking.guestEmail}</p>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">{booking.guestPhone}</p>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-sm text-slate-600 bg-slate-100 px-3 py-1 rounded-full font-medium">
                    {booking.roomType}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <div className="text-xs space-y-1">
                    <p className="flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                       <span className="text-slate-400">In:</span> {booking.checkIn}
                    </p>
                    <p className="flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                       <span className="text-slate-400">Out:</span> {booking.checkOut}
                    </p>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={cn(
                    "text-[10px] uppercase font-bold px-3 py-1 rounded-full",
                    booking.status === 'confirmed' ? "bg-green-50 text-green-600" : 
                    booking.status === 'pending' ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
                  )}>
                    {booking.status}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <p className="font-bold text-slate-900">${booking.totalAmount}</p>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => onDelete(booking.id)}
                      className="p-2 text-red-400 md:text-red-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredBookings.length === 0 && (
        <div className="p-20 text-center">
          <p className="text-slate-400 font-serif text-lg italic">No matching reservations found across the archives.</p>
        </div>
      )}
    </div>
  );
};
