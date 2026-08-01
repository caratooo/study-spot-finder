import { useQuery } from '@tanstack/react-query';
import { fetchSpots } from '@/db/queries';

export function useSpots() {
  return useQuery({
    queryKey: ['spots'],
    queryFn: fetchSpots,
  });
}
