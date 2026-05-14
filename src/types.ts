export type RoomType = 'Deluxe' | 'Executive Suite' | 'Presidential' | 'Family Suite';

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  price: number;
  image: string;
  description: string;
  amenities: string[];
}

export interface Booking {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomType: RoomType;
  checkIn: string;
  checkOut: string;
  totalAmount: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  avatar: string;
  date: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
