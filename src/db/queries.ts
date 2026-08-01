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
