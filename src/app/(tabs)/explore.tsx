import InfoCard from "@/components/ui/InfoCard";
import { View, Text, StyleSheet, useWindowDimensions } from "react-native";
import KeyboardDemoScreen from "../keyboard-demo";

export default function ExploreScreen() {
  const { width, height } = useWindowDimensions();

  const isTablet = width >= 768;
  const items = ["Profile", "Settings", "Notifications", "Help"];

  // function updateTransaction(
  //   id: number,
  //   updates: Partial<Omit<Transaction, "id">>,
  // ) {
  //   setTransactions((prev) => {
  //     const existing = prev.find((item) => item.id === id);

  //     if (!existing) return prev;

  //     const hasChanges = Object.entries(updates).some(
  //       ([key, value]) => existing[key as keyof Transaction] !== value,
  //     );

  //     if (!hasChanges) return prev;

  //     return prev.map((transaction) =>
  //       transaction.id === id ? { ...transaction, ...updates } : transaction,
  //     );
  //   });
  // }

  return (
    <View style={styles.container}>
      <Text>Window width: {width}</Text>
      <Text>Window height: {height}</Text>

      <View style={styles.cardsContainer}>
        {items.map((item) => (
          <View
            key={item}
            style={[styles.card, { width: isTablet ? "45%" : "100%" }]}
          >
            <InfoCard title={item}>
              <Text>Hello</Text>
            </InfoCard>
            <KeyboardDemoScreen />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
  },
  card: {
    backgroundColor: "#dbeafe",
    padding: 24,
    borderRadius: 12,
  },
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
});
