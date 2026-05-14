/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { useBookings } from './hooks/useBookings';
import { Room, Booking } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<'landing' | 'dashboard'>('landing');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [searchDates, setSearchDates] = useState({
    checkIn: new Date().toISOString().split('T')[0],
    checkOut: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
  });
  const { addBooking } = useBookings();

  const handleBookingConfirm = (booking: Booking) => {
    addBooking(booking);
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-slate-900 selection:text-white">
      <Navbar activeView={activeView} onViewChange={setActiveView} />
      
      {activeView === 'landing' ? (
        <>
          <LandingPage 
            onBookRoom={setSelectedRoom} 
            searchDates={searchDates} 
            setSearchDates={setSearchDates} 
          />
          <Footer />
        </>
      ) : (
        <Dashboard onViewChange={setActiveView} />
      )}

      {selectedRoom && (
        <BookingModal 
          room={selectedRoom} 
          initialDates={searchDates}
          onClose={() => setSelectedRoom(null)} 
          onConfirm={handleBookingConfirm}
        />
      )}
    </div>
  );
}

