import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import { useSpots } from '@/hooks/useSpots';
import { useSubmitRating } from '@/hooks/useSubmitRating';
import { useAppSelector } from '@/hooks/useStore';

const ratingOptions = [
  { value: 1, label: 'Quiet', color: '#16a34a' },
  { value: 2, label: 'A little busy', color: '#fde68a' },
  { value: 3, label: 'Moderately busy', color: '#facc15' },
  { value: 4, label: 'Pretty full', color: '#f97316' },
  { value: 5, label: 'Packed', color: '#dc2626' },
] as const;

export default function RateBusynessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const spotId = parseInt(params.id ?? '0', 10);
  const [selectedRating, setSelectedRating] = useState<1 | 2 | 3 | 4 | 5 | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const userId = useAppSelector((state) => state.auth.user?.id);
  const { data: spots } = useSpots();
  const spot = spots?.find((item) => item.id === spotId);
  const { mutate: submitRating, isPending } = useSubmitRating();

  if (!spot) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Spot not found' }} />
        <Text style={styles.errorText}>Spot not found.</Text>
      </View>
    );
  }

  if (!userId) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Rate busyness' }} />
        <Text style={styles.errorText}>Please log in to rate this spot.</Text>
      </View>
    );
  }

  const handleSubmit = () => {
    if (!selectedRating || !userId) return;
    setErrorMessage(null);

    submitRating(
      { spotId, userId, busyness: selectedRating },
      {
        onSuccess: () => {
          router.replace({
            pathname: '/spot/[id]/confirmation',
            params: { id: spotId, rating: selectedRating },
          });
        },
        onError: (error: Error) => {
          if (error.message === 'already_rated') {
            setErrorMessage("You've already rated this spot in the last 2 hours.");
          } else {
            setErrorMessage('Something went wrong. Please try again.');
          }
        },
      }
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Rate busyness' }} />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <Text style={styles.title}>How packed is it?</Text>
        <Text style={styles.spotName}>{spot.name}</Text>
        <Text style={styles.location}>{spot.buildingName}</Text>
      </View>

      <View style={styles.ratingRow}>
        {ratingOptions.map((option) => {
          const isSelected = selectedRating === option.value;

          return (
            <Pressable
              key={option.value}
              onPress={() => setSelectedRating(option.value)}
              style={[
                styles.ratingCircle,
                isSelected && {
                  borderColor: option.color,
                  backgroundColor: option.color,
                },
              ]}
            >
              <Text
                style={[
                  styles.ratingNumber,
                  isSelected && { color: option.value === 2 ? '#854d0e' : '#ffffff' },
                ]}
              >
                {option.value}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.labelsRow}>
        <Text style={styles.labelText}>{ratingOptions[0].label}</Text>
        <Text style={styles.labelText}>{ratingOptions[4].label}</Text>
      </View>

      <View style={styles.centerContent}>
        <Text style={styles.centerDescription}>
          {selectedRating
            ? ratingOptions.find((option) => option.value === selectedRating)?.label
            : 'Tap a number to rate.'}
        </Text>
        {errorMessage && <Text style={styles.inlineError}>{errorMessage}</Text>}
      </View>

      <Pressable
        style={[styles.submitButton, (!selectedRating || isPending) && styles.submitButtonDisabled]}
        disabled={!selectedRating || isPending}
        onPress={handleSubmit}
      >
        <Text style={styles.submitButtonText}>
          {isPending ? 'Submitting…' : selectedRating ? 'Submit rating' : 'Select a rating above.'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 32,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'flex-start',
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    color: '#93c5fd',
    fontSize: 16,
    fontWeight: '700',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  spotName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    opacity: 0.75,
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  ratingCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: '#475569',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a',
  },
  ratingNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#f8fafc',
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 12,
  },
  labelText: {
    fontSize: 12,
    opacity: 0.7,
    maxWidth: 70,
    textAlign: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 90,
    gap: 12,
  },
  centerDescription: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    color: '#f8fafc',
  },
  inlineError: {
    fontSize: 14,
    color: '#f87171',
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#2563eb',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#334155',
    opacity: 0.7,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  errorText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 32,
  },
});
