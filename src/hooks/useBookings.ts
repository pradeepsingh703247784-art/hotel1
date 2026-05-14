import { useState, useEffect } from 'react';
import { Booking, Inquiry } from '../types';

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  useEffect(() => {
    const savedBookings = localStorage.getItem('luxestay_bookings');
    const savedInquiries = localStorage.getItem('luxestay_inquiries');
    
    if (savedBookings) setBookings(JSON.parse(savedBookings));
    if (savedInquiries) setInquiries(JSON.parse(savedInquiries));
    
    // Add some initial mock data if empty
    if (!savedBookings) {
      const mockBookings: Booking[] = [
        {
          id: 'bk-1',
          guestName: 'John Doe',
          guestEmail: 'john@example.com',
          guestPhone: '+1 234 567 8901',
          roomType: 'Executive Suite',
          checkIn: '2024-06-01',
          checkOut: '2024-06-05',
          totalAmount: 1400,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
        },
        {
          id: 'bk-2',
          guestName: 'Jane Smith',
          guestEmail: 'jane@example.com',
          guestPhone: '+1 987 654 3210',
          roomType: 'Deluxe',
          checkIn: '2024-06-10',
          checkOut: '2024-06-12',
          totalAmount: 600,
          status: 'pending',
          createdAt: new Date().toISOString(),
        }
      ];
      setBookings(mockBookings);
      localStorage.setItem('luxestay_bookings', JSON.stringify(mockBookings));
    }
  }, []);

  const addBooking = (booking: Booking) => {
    const updated = [...bookings, booking];
    setBookings(updated);
    localStorage.setItem('luxestay_bookings', JSON.stringify(updated));
  };

  const addInquiry = (inquiry: Inquiry) => {
    const updated = [...inquiries, inquiry];
    setInquiries(updated);
    localStorage.setItem('luxestay_inquiries', JSON.stringify(updated));
  };

  const deleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem('luxestay_bookings', JSON.stringify(updated));
  };

  return { bookings, inquiries, addBooking, addInquiry, deleteBooking };
}
