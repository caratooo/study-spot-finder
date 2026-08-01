export type Spot = {
  id: number;
  name: string;
  building: number;
  busyness: number;
};

export type Building = {
  id: number;
  name: string;
  location: string;
  spots: number[];
};

export type University = {
  id: number;
  name: string;
  location: string;
  buildings: number[];
};

export type VisitedSpot = {
  id: number;
  spot: number;
  user: number;
  time: string;
  busyness: number;
};

export type UserRow = {
  id: number;
  created_at: string;
  university: number;
  recent_spots: number[];
  fav_spots: number[];
  email: string;
  password: string;
};
