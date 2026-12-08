import { View, Text, Pressable } from "react-native";

type TransactionItemProps = {
  title: string;
  amount: number;
  onDelete: () => void;
  onEdit: () => void;
};

const TransactionItem = ({
  title,
  amount,
  onDelete,
  onEdit,
}: TransactionItemProps) => {
  return (
    <View>
      <Text>{title}</Text>
      <Text style={{ color: amount < 0 ? "red" : "green" }}>
        {amount.toLocaleString()}
      </Text>
      <Pressable onPress={onEdit}>
        <Text>Edit</Text>
      </Pressable>
      <Pressable onPress={onDelete}>
        <Text>Delete</Text>
      </Pressable>
    </View>
  );
};

export default TransactionItem;
