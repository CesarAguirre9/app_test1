import { Stack, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const features = [
  { icon: "⚡", title: "Quick to add", body: "Jot something down in seconds." },
  { icon: "✅", title: "Easy to clear", body: "Tap an item when you're done." },
  { icon: "🎯", title: "Stay focused", body: "One simple list, no clutter." },
];

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brand}>Ya pero eres o no eres</Text>
        <Text style={styles.headline}>Get it out of your head.</Text>
        <Text style={styles.sub}>
          A simple list for the things you don't want to forget.
        </Text>

        {features.map((f) => (
          <View key={f.title} style={styles.card}>
            <Text style={styles.icon}>{f.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{f.title}</Text>
              <Text style={styles.cardBody}>{f.body}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <Pressable
        onPress={() => router.push("/list")}
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
      >
        <Text style={styles.buttonText}>Get started</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F7FB" },
  content: { padding: 24, gap: 16 },
  brand: { fontSize: 18, fontWeight: "700", color: "#4F46E5" },
  headline: { fontSize: 38, fontWeight: "800", color: "#111827" },
  sub: { fontSize: 17, color: "#6B7280", marginBottom: 8 },
  card: {
    flexDirection: "row",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  icon: { fontSize: 26 },
  cardTitle: { fontSize: 17, fontWeight: "700", color: "#111827" },
  cardBody: { fontSize: 15, color: "#6B7280" },
  button: {
    margin: 24,
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
    backgroundColor: "#4F46E5",
  },
  buttonText: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },
});
