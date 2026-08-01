import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import { useSpots } from '@/hooks/useSpots';

const busynessStatusMap: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: 'Quiet',
  2: 'A little busy',
  3: 'Moderately busy',
  4: 'Pretty full',
  5: 'Packed',
};

const selectedSegmentColors: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: '#16a34a',
  2: '#fde68a',
  3: '#facc15',
  4: '#f97316',
  5: '#dc2626',
};

const studentsHelped = 24;

export default function ConfirmationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string; rating?: string }>();
  const spotId = parseInt(params.id ?? '0', 10);
  const rating = parseInt(params.rating ?? '0', 10) as 1 | 2 | 3 | 4 | 5;

  const { data: spots } = useSpots();
  const spot = spots?.find((item) => item.id === spotId);

  if (!spot || !rating || rating < 1 || rating > 5) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Confirmation' }} />
        <Text style={styles.errorText}>Something went wrong.</Text>
      </View>
    );
  }

  const currentStatus = busynessStatusMap[rating];
  const indicatorLevels = [1, 2, 3, 4, 5];

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Confirmation' }} />

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>✓</Text>
        </View>

        <Text style={styles.heading}>Thanks! 🎉</Text>
        <Text style={styles.subheading}>Your update is live for everyone searching this spot.</Text>

        <View style={styles.summaryCard}>
          <View style={styles.cardHeader}>
            <View style={styles.cardTitleBlock}>
              <Text style={styles.cardTitle}>{spot.name}</Text>
              <Text style={styles.cardLocation}>{spot.buildingName}</Text>
            </View>
            <Text style={styles.busynessLabel}>{currentStatus}</Text>
          </View>

          <View style={styles.indicatorRow}>
            {indicatorLevels.map((level) => (
              <View
                key={level}
                style={[
                  styles.indicatorSegment,
                  level <= rating
                    ? { backgroundColor: selectedSegmentColors[rating] }
                    : styles.indicatorSegmentInactive,
                ]}
              />
            ))}
          </View>
        </View>

        <Text style={styles.footerText}>
          You've helped <Text style={styles.footerHighlight}>{studentsHelped} students</Text> find a seat this week.
        </Text>
      </View>

      <Pressable style={styles.homeButton} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.homeButtonText}>Back to home</Text>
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
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  iconText: {
    fontSize: 40,
    fontWeight: '800',
    color: '#f8fafc',
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 15,
    opacity: 0.75,
    textAlign: 'center',
    marginBottom: 24,
    maxWidth: 280,
  },
  summaryCard: {
    width: '100%',
    backgroundColor: '#0f172a',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#1f2937',
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12,
  },
  cardTitleBlock: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardLocation: {
    fontSize: 14,
    opacity: 0.75,
  },
  busynessLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#93c5fd',
    textAlign: 'right',
    flexShrink: 1,
  },
  indicatorRow: {
    flexDirection: 'row',
    gap: 6,
  },
  indicatorSegment: {
    flex: 1,
    height: 8,
    borderRadius: 999,
  },
  indicatorSegmentInactive: {
    backgroundColor: '#334155',
  },
  footerText: {
    fontSize: 14,
    opacity: 0.75,
    textAlign: 'center',
    marginTop: 8,
  },
  footerHighlight: {
    fontWeight: '700',
    color: '#f8fafc',
  },
  homeButton: {
    backgroundColor: '#2563eb',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 'auto',
  },
  homeButtonText: {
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
