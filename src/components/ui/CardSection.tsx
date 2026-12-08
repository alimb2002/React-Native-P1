import { StyleSheet, Text, View } from "react-native";

type CardSectionProps = {
  title: string;
  children?: React.ReactNode;
};

export default function CardSection({ title, children }: CardSectionProps) {
  return (
    <View>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
});
