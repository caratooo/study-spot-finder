export type Spot = {
  id: string;
  name: string;
  location: string;
  busyness: 'Low' | 'Medium' | 'High';
  rating: number;
  openHours: string;
  amenities: string[];
};

export const featuredSpots: Spot[] = [
  {
    id: '1',
    name: 'Middlesex Library North',
    location: 'Science & Engineering Building',
    busyness: 'Low',
    rating: 4.8,
    openHours: 'Open until 11:00 PM',
    amenities: ['Wi-Fi', 'Charging', 'Quiet zones'],
  },
  {
    id: '2',
    name: 'The Study Loft',
    location: 'University College',
    busyness: 'Medium',
    rating: 4.5,
    openHours: 'Open until 10:00 PM',
    amenities: ['Coffee', 'Power outlets', 'Group tables'],
  },
  {
    id: '3',
    name: 'Campus Commons Cafe',
    location: 'Student Centre',
    busyness: 'High',
    rating: 4.2,
    openHours: 'Open until 9:00 PM',
    amenities: ['Snacks', 'Fast Wi-Fi', 'Food'],
  },
];
