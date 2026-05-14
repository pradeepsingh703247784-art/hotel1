import { Room } from './types';

export const ROOMS: Room[] = [
  {
    id: 'r1',
    name: 'Garden Deluxe',
    type: 'Deluxe',
    price: 250,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800',
    description: 'A serene escape featuring a private garden view and contemporary Balinese design.',
    amenities: ['Free WiFi', 'Mini Bar', 'King Bed', 'Rain Shower']
  },
  {
    id: 'r2',
    name: 'Azure Executive',
    type: 'Executive Suite',
    price: 450,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800',
    description: 'Elevated luxury with panoramic ocean views and a spacious separate living area.',
    amenities: ['Ocean View', 'Smart TV', 'Lounge Access', 'Personal Butler']
  },
  {
    id: 'r3',
    name: 'Grand Presidential',
    type: 'Presidential',
    price: 950,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800',
    description: 'The pinnacle of luxury. Fully equipped kitchen, private pool, and expansive terrace.',
    amenities: ['Private Pool', 'Gourmet Kitchen', 'Cinema Room', 'Airport Transfer']
  },
  {
    id: 'r4',
    name: 'Horizon Family',
    type: 'Family Suite',
    price: 600,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800',
    description: 'Interconnected rooms designed for comfort and privacy for the whole family.',
    amenities: ['Kids Play Area', 'Kitchenette', 'Two Baths', 'Playstation 5']
  }
];

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Elena Rodriguez',
    rating: 5,
    comment: 'An absolute masterpiece of hospitality. The attention to detail in the Presidential Suite was beyond my expectations.',
    avatar: 'https://i.pravatar.cc/150?u=elena',
    date: '2024-03-15'
  },
  {
    id: 'rev-2',
    author: 'James Chen',
    rating: 4,
    comment: 'Exceptional service and the breakfast buffet is to die for. Will definitely be returning for my next business trip.',
    avatar: 'https://i.pravatar.cc/150?u=james',
    date: '2024-04-02'
  },
  {
    id: 'rev-3',
    author: 'Sarah Jenkins',
    rating: 5,
    comment: 'The Azure Executive suite provided the most tranquil ocean view I have ever experienced. Pure bliss.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    date: '2024-04-10'
  }
];
