import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Mail, CreditCard, CheckCircle, Phone } from 'lucide-react';
import { differenceInDays, parseISO } from 'date-fns';
import { Room, Booking } from '../types';
import { generateId } from '../lib/utils';

interface BookingModalProps {
  room: Room | null;
  initialDates: { checkIn: string; checkOut: string };
  onClose: () => void;
  onConfirm: (booking: Booking) => void;
}

export const BookingModal = ({ room, initialDates, onClose, onConfirm }: BookingModalProps) => {
  const [step, setStep] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    checkIn: initialDates.checkIn,
    checkOut: initialDates.checkOut,
  });

  if (!room) return null;

  const calculateTotal = () => {
    if (!formData.checkIn || !formData.checkOut) return room.price;
    const start = parseISO(formData.checkIn);
    const end = parseISO(formData.checkOut);
    const nights = Math.max(1, differenceInDays(end, start));
    return room.price * nights;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    
    setLoading(true);
    setError(null);

    const booking: Booking = {
      id: `BK-${generateId().toUpperCase()}`,
      guestName: formData.name,
      guestEmail: formData.email,
      guestPhone: formData.phone,
      roomType: room.type,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      totalAmount: calculateTotal(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    
    // Call backend notification API
    try {
      const response = await fetch('/api/bookings/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('Booking confirmation failed:', result);
        setError('Your booking was successful, but we could not send a confirmation email. Please check your contact details or contact support.');
      }
    } catch (err) {
      console.error('Failed to send confirmation:', err);
      setError('Connection error. Booking confirmed locally, but notification might have failed.');
    } finally {
      setLoading(false);
    }

    onConfirm(booking);
    setStep(3);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] overflow-y-auto">
        <div className="min-h-full flex items-start md:items-center justify-center p-4 md:p-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-3xl rounded-[32px] md:rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row my-auto"
          >
            {/* Room Preview Sidebar */}
            <div className="w-full md:w-80 bg-slate-900 p-6 md:p-8 text-white flex flex-col">
              <div className="flex-1 flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-0">
                <div className="flex-1 md:w-full">
                  <span className="text-white/50 text-[10px] uppercase tracking-widest font-bold block mb-1 md:mb-2">Reservation for</span>
                  <h3 className="text-lg md:text-2xl font-serif mb-2 md:mb-4">{room.name}</h3>
                </div>
                <div className="w-24 h-16 md:w-full md:aspect-square rounded-xl md:rounded-2xl overflow-hidden mb-0 md:mb-6 shrink-0">
                  <img src={room.image} className="w-full h-full object-cover" alt={room.name} referrerPolicy="no-referrer" />
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="space-y-3 md:space-y-4">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-white/40 text-[10px] md:text-xs">Rate</span>
                    <span className="font-medium text-sm md:text-base">${room.price}/night</span>
                  </div>
                  <div className="flex justify-between items-center text-base md:text-lg font-serif">
                    <span className="text-white/40">Total</span>
                    <span>Est. ${calculateTotal()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 p-6 md:p-10 relative">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 z-10"
              >
                <X className="w-5 h-5" />
              </button>

            {step === 3 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-3xl font-serif text-slate-900 mb-2">Booking Confirmed!</h3>
                {error ? (
                  <p className="text-amber-600 bg-amber-50 p-4 rounded-xl text-sm mb-8 border border-amber-100">
                    {error}
                  </p>
                ) : (
                  <p className="text-slate-500 mb-8">A confirmation email and SMS has been sent to your contact details. We look forward to hosting you.</p>
                )}
                <button 
                  onClick={onClose}
                  className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-8">
                  <h3 className="text-2xl font-serif text-slate-900 mb-1">
                    {step === 1 ? "Guest Details" : "Confirm Booking"}
                  </h3>
                  <p className="text-slate-400 text-sm">Step {step} of 2</p>
                </div>

                <div className="space-y-6">
                  {step === 1 ? (
                    <>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-slate-400">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                          <input 
                            required
                            type="text"
                            placeholder="John Doe"
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-slate-400">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                          <input 
                            required
                            type="email"
                            placeholder="john@example.com"
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none transition-all"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-slate-400">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                          <input 
                            required
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none transition-all"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase text-slate-400">Check In</label>
                          <input 
                            required
                            type="date"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-slate-900 outline-none"
                            value={formData.checkIn}
                            onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase text-slate-400">Check Out</label>
                          <input 
                            required
                            type="date"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-slate-900 outline-none"
                            value={formData.checkOut}
                            onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-full border border-slate-200 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase font-bold text-slate-400 leading-none">Payment Policy</p>
                          <p className="text-sm text-slate-800">Pay at dynamic check-in counter</p>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-slate-200">
                        <p className="text-xs text-slate-500 leading-relaxed">
                          By clicking confirm, you agree to our terms of service and cancellation policies. Total includes all taxes and service charges.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 pt-4">
                    {step === 2 && (
                      <button 
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 py-4 text-slate-400 font-bold hover:text-slate-600"
                      >
                        Back
                      </button>
                    )}
                    <button 
                      type="submit"
                      disabled={loading}
                      className="flex-[2] bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        step === 1 ? "Next Step" : "Confirm Booking"
                      )}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
