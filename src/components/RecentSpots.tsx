import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import SpotCard from '@/components/SpotCard';
import type { Spot } from '@/data/spots';

type RecentSpotsProps = {
  spots: Spot[];
};

export default function RecentSpots({ spots }: RecentSpotsProps) {
  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Recent spots</Text>
          <Text style={styles.subtitle}>Fresh picks for today</Text>
        </View>
        {/* Placeholder action text in case this section is expanded later */}
        <Text style={styles.action}>See all</Text>
      </View>

      {spots.map((spot) => (
        <SpotCard key={spot.id} spot={spot} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 8,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
    opacity: 0.75,
    marginTop: 4,
  },
  action: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563eb',
  },
});
