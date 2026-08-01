import bcrypt from 'bcryptjs';
import { supabase } from './supabase';
import type { Spot, UserRow } from './types';

export async function fetchSpots(): Promise<(Spot & { buildingName: string })[]> {
  const { data, error } = await supabase
    .from('Spot')
    .select('id, name, building, busyness, Building(name)');

  if (error) throw new Error(error.message);

  return (data ?? []).map((row: any) => ({
    id: row.id,
    name: row.name,
    building: row.building,
    busyness: row.busyness,
    buildingName: row.Building?.name ?? '',
  }));
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ id: number; email: string }> {
  const { data, error } = await supabase
    .from('User')
    .select('id, email, password')
    .eq('email', email)
    .single();

  if (error || !data) throw new Error('Invalid email or password');

  const match = await bcrypt.compare(password, data.password);
  if (!match) throw new Error('Invalid email or password');

  return { id: data.id, email: data.email };
}

export async function signupUser(
  email: string,
  password: string
): Promise<{ id: number; email: string }> {
  const hashed = await bcrypt.hash(password, 10);

  const { data, error } = await supabase
    .from('User')
    .insert({ email, password: hashed })
    .select('id, email')
    .single();

  if (error || !data) throw new Error(error?.message ?? 'Signup failed');

  return { id: data.id, email: data.email };
}

export async function fetchProfile(
  userId: number
): Promise<{ universityName: string; favSpotIds: number[] }> {
  const { data, error } = await supabase
    .from('User')
    .select('fav_spots, University(name)')
    .eq('id', userId)
    .single();

  if (error || !data) throw new Error(error?.message ?? 'Failed to load profile');

  return {
    universityName: (data as any).University?.name ?? '',
    favSpotIds: (data as any).fav_spots ?? [],
  };
}

export async function fetchFavSpots(favSpotIds: number[]): Promise<Spot[]> {
  if (favSpotIds.length === 0) return [];

  const { data, error } = await supabase
    .from('Spot')
    .select('id, name, building, busyness')
    .in('id', favSpotIds);

  if (error) throw new Error(error.message);

  return data ?? [];
}

export async function fetchSpotBusyness(spotId: number): Promise<number> {
  const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();

  const { data: recentRatings, error: ratingsError } = await supabase
    .from('VisitedSpot')
    .select('busyness')
    .eq('spot', spotId)
    .gte('time', twoHoursAgo);

  if (ratingsError) throw new Error(ratingsError.message);

  if (recentRatings && recentRatings.length > 0) {
    const avg = recentRatings.reduce<number>((sum, row: { busyness: number }) => sum + row.busyness, 0) / recentRatings.length;
    return Math.round(avg);
  }

  const { data: spot, error: spotError } = await supabase
    .from('Spot')
    .select('busyness')
    .eq('id', spotId)
    .single();

  if (spotError || !spot) throw new Error(spotError?.message ?? 'Spot not found');
  return spot.busyness;
}

export async function submitRating(
  spotId: number,
  userId: number,
  busyness: number
): Promise<void> {
  const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();

  const { data: existing, error: checkError } = await supabase
    .from('VisitedSpot')
    .select('id')
    .eq('spot', spotId)
    .eq('user', userId)
    .gte('time', twoHoursAgo)
    .limit(1);

  if (checkError) throw new Error(checkError.message);
  if (existing && existing.length > 0) throw new Error('already_rated');

  const { error: insertError } = await supabase
    .from('VisitedSpot')
    .insert({ spot: spotId, user: userId, busyness, time: new Date().toISOString() });

  if (insertError) throw new Error(insertError.message);
}
