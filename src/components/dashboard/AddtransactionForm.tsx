import { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";

type NewTransaction = {
  title: string;
  amount: number;
};

type FormState = {
  title: string;
  amount: string;
};

type AddTransactionFormProps = {
  onAdd: (transaction: NewTransaction) => void;
  editingTransaction?: (NewTransaction & { id: string }) | null;
};

const AddTransactionForm = ({
  onAdd,
  editingTransaction,
}: AddTransactionFormProps) => {
  const [transaction, setTransaction] = useState<FormState>({
    title: "",
    amount: "",
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editingTransaction) {
      setTransaction({
        title: editingTransaction.title,
        amount: String(editingTransaction.amount),
      });
    } else {
      setTransaction({
        title: "",
        amount: "",
      });
    }
  }, [editingTransaction]);

  const handleSubmit = () => {
    const title = transaction.title.trim();
    const amount = Number(transaction.amount);

    if (!title || !transaction.amount.trim()) {
      setError("Please fill in both fields.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    setError(null);
    onAdd({ title, amount });

    setTransaction({ title: "", amount: "" });
  };
  return (
    <View>
      <Text>Please fill the form</Text>
      <TextInput
        value={transaction.title}
        style={{
          borderWidth: 1,
          borderColor: "black",
          height: 45,
          padding: 10,
        }}
        placeholder="title"
        onChangeText={(text) => {
          setTransaction((prev) => ({ ...prev, title: text }));
          setError(null);
        }}
      />
      <TextInput
        placeholder="number"
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          borderColor: "black",
          height: 45,
          padding: 10,
        }}
        value={transaction.amount}
        onChangeText={(number) => {
          setTransaction((prev) => ({ ...prev, amount: number }));
          setError(null);
        }}
      />
      <Pressable onPress={handleSubmit}>
        <Text>Add new transaction</Text>
      </Pressable>
      {error && <Text>{error}</Text>}
    </View>
  );
};

export default AddTransactionForm;
