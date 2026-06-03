import { Caravan, TourPackage, MapMarker, Achievement } from './types';

export const INITIAL_CARAVANS: Caravan[] = [
  {
    id: '1',
    name: 'Ocean Breeze VW',
    location: 'Lisboa, Portugal • 5km do centro',
    passengerCapacity: 4,
    beds: 2,
    category: 'Campervan',
    dailyPrice: 90,
    rating: 4.9,
    badge: 'EASY DRIVE',
    image: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&q=80&w=1200', // Beautiful white motorhome parked next to quiet coastal waters at sunset
    amenities: ['4 Lugares', '2 Camas', 'Solar'],
  },
  {
    id: '2',
    name: 'Sunny Nomads',
    location: 'Faro, Portugal • Perto do Aeroporto',
    passengerCapacity: 2,
    beds: 1,
    category: 'Premium',
    dailyPrice: 115,
    rating: 5.0,
    badge: 'EASY DRIVE',
    image: 'https://images.unsplash.com/photo-1513311014876-17b431a8077e?auto=format&fit=crop&q=80&w=1200', // Yellow campervan cozy setup in woods at sunset
    amenities: ['2 Lugares', 'Frigorífico', 'Pet Friendly'],
  },
  {
    id: '3',
    name: 'Grand Tourer Mercedes',
    location: 'Porto, Portugal',
    passengerCapacity: 5,
    beds: 3,
    category: 'Autocaravana',
    dailyPrice: 140,
    rating: 4.8,
    badge: 'PREMIUM',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200', // High-end modern campervan setup
    amenities: ['5 Lugares', 'Chuveiro Quente', 'Fogão Integrado'],
  },
  {
    id: '4',
    name: 'Vasco da Gama Cruiser',
    location: 'Coimbra, Portugal',
    passengerCapacity: 3,
    beds: 2,
    category: 'Transformada',
    dailyPrice: 95,
    rating: 4.7,
    badge: 'COZY DESIGN',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=1200', // Red retro VW campervan on clifftop ocean overlook
    amenities: ['3 Lugares', 'WC Químico', 'Aquecedor Integrado'],
  },
  {
    id: '5',
    name: 'Costa Vicentina Surf',
    location: 'Aljezur, Algarve',
    passengerCapacity: 2,
    beds: 1,
    category: 'Campervan',
    dailyPrice: 85,
    rating: 4.8,
    badge: 'SURF EDITION',
    image: 'https://images.unsplash.com/photo-1565120130276-dfbd9a7a3ad7?auto=format&fit=crop&q=80&w=1200', // Orange/white vintage roadtrip camper surf edition
    amenities: ['2 Lugares', 'Suporte Surf', 'Gás Exterior'],
  },
  {
    id: '6',
    name: 'Serra da Estrela Explorer',
    location: 'Viseu, Portugal',
    passengerCapacity: 5,
    beds: 3,
    category: 'Autocaravana',
    dailyPrice: 155,
    rating: 4.9,
    badge: 'WINTER CORNER',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1200', // Adventure campervan parked in snow pine forest mountains
    amenities: ['5 Lugares', 'Isolamento Térmico', 'Forno e Clarabóia'],
  },
  {
    id: '7',
    name: 'Costa Nova Dreamer',
    location: 'Aveiro, Portugal',
    passengerCapacity: 3,
    beds: 2,
    category: 'Premium',
    dailyPrice: 110,
    rating: 4.9,
    badge: 'EASY DRIVE',
    image: 'https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?auto=format&fit=crop&q=80&w=1200', // Pretty retro transporter by sand dunes on beach
    amenities: ['3 Lugares', 'Cozinha Outdoor', 'Chuveiro Portátil'],
  },
  {
    id: '8',
    name: 'Wild Adventure Hybrid',
    location: 'Beja, Portugal',
    passengerCapacity: 4,
    beds: 2,
    category: 'Transformada',
    dailyPrice: 125,
    rating: 4.6,
    badge: 'OFF-GRID',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200', // Off road adventure black overland rig with rooftop setup
    amenities: ['4 Lugares', 'Bateria Solar Auxiliar', 'Tração 4x4'],
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'p1',
    title: 'Aveiro & Canais',
    subtitle: 'Explora a "Veneza de Portugal" a bordo de uma van. Inclui rota dos moliceiros e praias locais.',
    description: 'Explora a "Veneza de Portugal" a bordo de uma van. Inclui rota dos moliceiros e praias locais.',
    image: 'https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?auto=format&fit=crop&q=80&w=1200', // Signature Costa Nova striped houses near Aveiro canals
    tags: ['Gafanha', 'Santa Joana', 'Picota'],
    isHot: false,
  },
  {
    id: 'p2',
    title: 'Figueira Vibes',
    subtitle: 'Praia infinita, noites longas e a melhor base para os festivais de verão da região centro.',
    description: 'Praia infinita, noites longas e a melhor base para os festivais de verão da região centro.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200', // Beach sunset vibe
    tags: ['RFM SOMNI', 'Santos Rocha', 'Oasis'],
    isHot: true,
  },
];

export const MAP_MARKERS: MapMarker[] = [
  // Lisboa/Sul
  { id: 'm1', lat: 80, lng: 45, label: 'Lisboa base', type: 'youngroad', details: 'Ponto YoungRoad principal. Campervans prontas a arrancar.' },
  { id: 'm2', lat: 85, lng: 40, label: 'Parque de Campismo de Monsanto', type: 'campismo', details: 'Parque urbano arborizado com balneários e eletricidade.' },
  { id: 'm3', lat: 93, lng: 42, label: 'Secção Galp Costa da Caparica', type: 'combustivel', details: 'Abastecimento, lavagem auto e ar comprimido.' },
  { id: 'm4', lat: 91, lng: 48, label: 'Surf Camp d\'Arriba', type: 'parceiro', details: 'Parceiro YoungRoad: 15% Desconto em aulas de surf e refeição.' },

  // Centro / Aveiro / Figueira
  { id: 'm5', lat: 55, lng: 52, label: 'Aveiro Marina Van Spot', type: 'youngroad', details: 'Ponto YoungRoad: Estacionamento autorizado de frente para o canal.' },
  { id: 'm6', lat: 60, lng: 48, label: 'Camping Figueira da Foz', type: 'campismo', details: 'Acolhedor, junto à praia com WiFi e piscina.' },
  { id: 'm7', lat: 51, lng: 54, label: 'Burger & Co Aveiro', type: 'parceiro', details: 'Parceiro YoungRoad: Burger Grátis na compra de menu especial de explorador.' },

  // Porto / Norte
  { id: 'm8', lat: 35, lng: 56, label: 'Porto Bridge Lookout', type: 'youngroad', details: 'Ponto YoungRoad: Vista estonteante da Ponte D. Luís' },
  { id: 'm9', lat: 25, lng: 60, label: 'Gerês National Camp', type: 'campismo', details: 'Paraíso natural entre cascatas gigantes e floresta densa.' },

  // Algarve / Sagres
  { id: 'm10', lat: 95, lng: 38, label: 'Sagres Coastal Park', type: 'youngroad', details: 'Ponto YoungRoad: Estacionamento espetacular nos penhascos da costa vicentina.' },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'Explorador do Gerês',
    description: 'Completaste uma estadia de 2 dias no Parque Nacional da Peneda-Gerês.',
    unlocked: true,
    icon: '🌲',
  },
  {
    id: 'a2',
    title: 'Mestre da Fogueira',
    description: 'Partilhaste uma refeição à fogueira com outros viajantes YoungRoad.',
    unlocked: true,
    icon: '🔥',
  },
  {
    id: 'a3',
    title: 'Surfista do Sul',
    description: 'Apanha ondas em Sagres e regista a tua viagem.',
    unlocked: false,
    icon: '🏄‍♂️',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Arthur Araújo',
    role: 'Gestão Estratégica & Financeira',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Catarina Ribau',
    role: 'Desenho de Plataforma & Marketing',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Diogo Oliveira',
    role: 'Desenvolvimento do Ecossistema',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'João David Araújo',
    role: 'Arquitetura & Engenharia de Dados',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Valério Aprea',
    role: 'Design UX/UI & Interatividade',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
  },
];
