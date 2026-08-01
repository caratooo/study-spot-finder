import { useQuery } from '@tanstack/react-query';
import { fetchProfile, fetchFavSpots } from '@/db/queries';

export function useProfile(userId: number) {
  return useQuery({
    queryKey: ['profile', userId],
    queryFn: async () => {
      const { universityName, favSpotIds } = await fetchProfile(userId);
      const favSpots = await fetchFavSpots(favSpotIds);
      return { universityName, favSpots };
    },
    enabled: userId > 0,
  });
}
