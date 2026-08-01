import { ScrollView, StyleSheet, TextInput, Pressable, ActivityIndicator } from 'react-native';
import RecentSpots from '@/components/RecentSpots';
import { Text, View } from '@/components/Themed';
import { useSpots } from '@/hooks/useSpots';

const quickFilters = ['Quiet', 'Coffee', 'Study Rooms', 'Open Now'];

export default function HomeScreen() {
  const { data: spots, isLoading, error } = useSpots();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Find your next study spot</Text>
          <Text style={styles.subheading}>Discover calm places for focused work.</Text>

          <View style={styles.searchWrapper}>
            <TextInput
              placeholder="Search a spot, building, or vibe"
              placeholderTextColor="#94a3b8"
              style={styles.searchInput}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterScroll}
          >
            {quickFilters.map((filter) => (
              <Pressable key={filter} style={styles.filterChip}>
                <Text style={styles.filterText}>{filter}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {isLoading ? (
          <ActivityIndicator color="#93c5fd" style={styles.loader} />
        ) : error ? (
          <Text style={styles.errorText}>Failed to load spots</Text>
        ) : (
          <>
            <RecentSpots spots={spots ?? []} title="Recent spots" />
            <RecentSpots spots={spots ?? []} title="All spots" />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32 },
  header: { marginBottom: 16 },
  greeting: { fontSize: 28, fontWeight: '800', lineHeight: 36, marginBottom: 8 },
  subheading: { fontSize: 15, opacity: 0.75, marginBottom: 18, maxWidth: '90%' },
  searchWrapper: {
    backgroundColor: '#111827',
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 14,
  },
  searchInput: { height: 50, paddingHorizontal: 16, fontSize: 15, color: '#f8fafc' },
  filterScroll: { paddingVertical: 4 },
  filterChip: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#1e293b',
    marginRight: 10,
  },
  filterText: { fontSize: 13, fontWeight: '700', color: '#93c5fd' },
  loader: { marginTop: 40 },
  errorText: { color: '#f87171', textAlign: 'center', marginTop: 40 },
});
