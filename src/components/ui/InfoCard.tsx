import { View, Text, StyleSheet } from "react-native";
import CardSection from "./CardSection";

type InfoCardProps = {
  title: string;
  subtitle?: string;
  backgroundColor?: string;
  children?: React.ReactNode;
};

export default function InfoCard({
  children,
  title,
  subtitle,
  backgroundColor = "#dbeafe",
}: InfoCardProps) {
  return (
    <View style={[styles.card, { backgroundColor }]}>
      <CardSection title={title} />
      {subtitle && <Text>{subtitle}</Text>}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#dbeafe",
    padding: 24,
    borderRadius: 12,
  },
});
