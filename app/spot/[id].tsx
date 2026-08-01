import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { Text } from '@/components/Themed';
import { useSpots } from '@/hooks/useSpots';
import { useSpotBusyness } from '@/hooks/useSpotBusyness';

const busynessMeta: Record<1 | 2 | 3 | 4 | 5, { color: string; tint: string }> = {
  1: { color: '#16a34a', tint: '#dcfce7' },
  2: { color: '#65a30d', tint: '#ecfccb' },
  3: { color: '#d97706', tint: '#fde68a' },
  4: { color: '#ea580c', tint: '#fed7aa' },
  5: { color: '#dc2626', tint: '#fee2e2' },
};

export default function SpotDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const spotId = parseInt(params.id ?? '0', 10);

  const { data: spots } = useSpots();
  const spot = spots?.find((item) => item.id === spotId);

  const { data: liveBusyness, isLoading: busynessLoading } = useSpotBusyness(spotId);

  if (!spot) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Spot not found' }} />
        <Text style={styles.errorText}>Spot not found.</Text>
      </View>
    );
  }

  const busynessValue = liveBusyness ?? spot.busyness;
  const safebusyness = (Math.min(5, Math.max(1, busynessValue)) as 1 | 2 | 3 | 4 | 5);
  const meta = busynessMeta[safebusyness];
  const progressPercent = safebusyness * 20;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: spot.name }} />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <Text style={styles.name}>{spot.name}</Text>
      </View>

      <View style={styles.busynessCard}>
        <View style={styles.gaugeContainer}>
          <Svg width={148} height={148} viewBox="0 0 148 148" style={styles.svg}>
            <Circle
              cx="74"
              cy="74"
              r={radius}
              stroke={busynessLoading ? '#334155' : `${meta.color}33`}
              strokeWidth="12"
              fill="none"
            />
            {!busynessLoading && (
              <Circle
                cx="74"
                cy="74"
                r={radius}
                stroke={meta.color}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                transform="rotate(-90 74 74)"
              />
            )}
          </Svg>
          <View style={styles.innerCircle}>
            {busynessLoading ? (
              <Text style={[styles.busynessNumber, { color: '#475569' }]}>—</Text>
            ) : (
              <>
                <Text style={[styles.busynessNumber, { color: meta.color }]}>{safebusyness}</Text>
                <Text style={styles.outOfText}>of 5</Text>
              </>
            )}
          </View>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.characteristicsTitle}>Details</Text>
        <Text style={styles.characteristicsText}>{spot.buildingName}</Text>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>I'm heading here</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push({ pathname: '/spot/[id]/rate', params: { id: spotId } })}
        >
          <Text style={styles.secondaryButtonText}>I'm already here - rate it</Text>
        </Pressable>
      </View>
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
  header: {
    marginBottom: 24,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  backText: {
    color: '#93c5fd',
    fontSize: 16,
    fontWeight: '700',
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
  },
  busynessCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  gaugeContainer: {
    width: 148,
    height: 148,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  svg: {
    position: 'absolute',
  },
  innerCircle: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: '#020617',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  busynessNumber: {
    fontSize: 34,
    fontWeight: '800',
    lineHeight: 34,
  },
  outOfText: {
    fontSize: 11,
    opacity: 0.7,
    marginTop: 4,
    letterSpacing: 0.3,
  },
  infoCard: {
    backgroundColor: '#0f172a',
    borderRadius: 20,
    padding: 18,
    marginBottom: 24,
  },
  characteristicsTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  characteristicsText: {
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.8,
  },
  actions: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '700',
  },
  errorText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 32,
  },
});
