import { useQuery } from '@tanstack/react-query';
import { fetchSpotBusyness } from '@/db/queries';

export function useSpotBusyness(spotId: number) {
  return useQuery({
    queryKey: ['spot-busyness', spotId],
    queryFn: () => fetchSpotBusyness(spotId),
  });
}
