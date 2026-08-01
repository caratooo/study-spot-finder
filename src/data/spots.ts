export type Spot = {
  id: number | string;
  name: string;
  building?: number | string;
  buildingName?: string;
  location?: string;
  busyness: 1 | 2 | 3 | 4 | 5;
  rating?: number;
  openHours?: string;
  amenities?: string[];
  liveReports?: number;
  characteristics?: string[];
  selectedRating?: 1 | 2 | 3 | 4 | 5;
};

export const featuredSpots: Spot[] = [
  {
    id: 1,
    name: "Middlesex Library North",
    location: "Science & Engineering Building",
    busyness: 1,
    rating: 4.8,
    openHours: "Open until 11:00 PM",
    amenities: ["Wi-Fi", "Charging", "Quiet zones"],
    liveReports: 12,
    characteristics: ["Quiet", "Plugs available", "Great for deep work"],
  },
  {
    id: 2,
    name: "The Study Loft",
    location: "University College",
    busyness: 3,
    rating: 4.5,
    openHours: "Open until 10:00 PM",
    amenities: ["Coffee", "Power outlets", "Group tables"],
    liveReports: 8,
    characteristics: [
      "Coffee nearby",
      "Group tables",
      "Good for collaboration",
    ],
  },
  {
    id: 3,
    name: "Campus Commons Cafe",
    location: "Student Centre",
    busyness: 5,
    rating: 4.2,
    openHours: "Open until 9:00 PM",
    amenities: ["Snacks", "Fast Wi-Fi", "Food"],
    liveReports: 20,
    characteristics: ["Busy", "Food available", "Fast Wi-Fi"],
  },
];
