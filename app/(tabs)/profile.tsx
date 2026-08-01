import { StyleSheet, Pressable, ActivityIndicator, ScrollView } from 'react-native';
import { Text, View } from '@/components/Themed';
import SpotCard from '@/components/SpotCard';
import { useAppSelector, useAppDispatch } from '@/hooks/useStore';
import { useProfile } from '@/hooks/useProfile';
import { logout } from '@/features/auth/authSlice';
import { clearSession } from '@/lib/session';

export default function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { data, isLoading, error } = useProfile(user?.id ?? 0);

  async function handleLogout() {
    await clearSession();
    dispatch(logout());
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profile</Text>

      {isLoading ? (
        <ActivityIndicator color="#93c5fd" style={styles.loader} />
      ) : error ? (
        <Text style={styles.errorText}>Failed to load profile</Text>
      ) : (
        <>
          <Text style={styles.email}>{user?.email}</Text>
          {data?.universityName ? (
            <Text style={styles.university}>{data.universityName}</Text>
          ) : null}

          {data?.favSpots && data.favSpots.length > 0 ? (
            <>
              <Text style={styles.sectionTitle}>Favourite spots</Text>
              {data.favSpots.map((spot) => (
                <SpotCard key={spot.id} spot={spot} />
              ))}
            </>
          ) : (
            <Text style={styles.emptyText}>No favourite spots yet.</Text>
          )}
        </>
      )}

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  content: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 8 },
  email: { fontSize: 15, opacity: 0.75, marginBottom: 4 },
  university: { fontSize: 15, color: '#93c5fd', marginBottom: 24 },
  sectionTitle: { fontSize: 20, fontWeight: '800', marginBottom: 14 },
  emptyText: { fontSize: 14, opacity: 0.6, marginTop: 16 },
  loader: { marginTop: 40 },
  errorText: { color: '#f87171', marginTop: 40 },
  logoutButton: {
    marginTop: 40,
    backgroundColor: '#1e293b',
    borderRadius: 14,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: { color: '#f87171', fontWeight: '700', fontSize: 15 },
});
