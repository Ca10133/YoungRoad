export interface User {
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  isLoggedIn: boolean;
}

export interface Caravan {
  id: string;
  name: string;
  location: string;
  passengerCapacity: number;
  beds: number;
  category: 'Campervan' | 'Autocaravana' | 'Transformada' | 'Premium';
  dailyPrice: number;
  rating: number;
  badge?: string;
  image: string;
  amenities: string[];
  ownerId?: string;
}

export interface TourPackage {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  isHot?: boolean;
}

export interface MapMarker {
  id: string;
  lat: number; // simulated coordinates for the SVG map
  lng: number;
  label: string;
  type: 'youngroad' | 'campismo' | 'combustivel' | 'parceiro';
  details: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  icon: string;
}
