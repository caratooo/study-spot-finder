import { useQuery } from '@tanstack/react-query';
import { fetchSpotBusyness } from '@/db/queries';

export function useSpotBusyness(spotId: number | string) {
  return useQuery({
    queryKey: ['spot-busyness', spotId],
    queryFn: () => fetchSpotBusyness(Number(spotId)),
  });
}
