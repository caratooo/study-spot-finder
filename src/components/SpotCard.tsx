import { Text } from "@/components/Themed";
import type { Spot } from "@/data/spots";
import { useSpotBusyness } from "@/hooks/useSpotBusyness";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

type SpotCardProps = {
  spot: Spot;
};

const busynessMeta: Record<1 | 2 | 3 | 4 | 5, { color: string; tint: string }> =
  {
    1: { color: "#16a34a", tint: "#dcfce7" },
    2: { color: "#65a30d", tint: "#ecfccb" },
    3: { color: "#d97706", tint: "#fde68a" },
    4: { color: "#ea580c", tint: "#fed7aa" },
    5: { color: "#dc2626", tint: "#fee2e2" },
  };

export default function SpotCard({ spot }: SpotCardProps) {
  const { data: liveBusyness } = useSpotBusyness(spot.id);
  const busyness = (liveBusyness ?? spot.busyness) as 1 | 2 | 3 | 4 | 5;
  const meta = busynessMeta[busyness] ?? busynessMeta[3];
  const router = useRouter();

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/spot/${spot.id}` as never)}
    >
      <View style={styles.headerRow}>
        <Text style={styles.name}>{spot.name}</Text>
        <View style={[styles.badge, { backgroundColor: meta.tint }]}>
          <Text style={[styles.badgeText, { color: meta.color }]}>
            {spot.busyness}
          </Text>
        </View>
      </View>

      {spot.buildingName ? (
        <Text style={styles.location}>{spot.buildingName}</Text>
      ) : null}

      <View style={styles.busynessRow}>
        {([1, 2, 3, 4, 5] as const).map((level, index) => (
          <View
            key={level}
            style={[
              styles.bar,
              index < 4 ? styles.barMargin : undefined,
              busyness >= level
                ? { backgroundColor: meta.color }
                : styles.inactiveBar,
            ]}
          />
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    backgroundColor: "#0f172a",
    shadowColor: "#000",
    shadowOpacity: 0.16,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  name: {
    fontSize: 17,
    fontWeight: "800",
    flex: 1,
    paddingRight: 10,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  location: {
    fontSize: 13,
    opacity: 0.75,
    marginBottom: 12,
  },
  busynessRow: {
    flexDirection: "row",
    marginTop: 4,
  },
  bar: {
    flex: 1,
    height: 8,
    borderRadius: 999,
  },
  barMargin: {
    marginRight: 8,
  },
  inactiveBar: {
    backgroundColor: "#334155",
  },
});
