import { useMutation, useQueryClient } from '@tanstack/react-query';
import { submitRating } from '@/db/queries';

export function useSubmitRating() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ spotId, userId, busyness }: { spotId: number; userId: number; busyness: number }) =>
      submitRating(spotId, userId, busyness),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['spot-busyness', variables.spotId] });
    },
  });
}
