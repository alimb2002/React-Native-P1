import { View } from "react-native";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import BalanceCard from "@/components/dashboard/BalanceCard";
import TransactionList from "@/components/dashboard/TransactionList";
import AddTransactionForm from "@/components/dashboard/AddtransactionForm";
import { useAuth } from "@/context/AuthContext";
import { Pressable, Text } from "react-native";

import { useState } from "react";
import ImagePickerScreen from "../image-picker";

type NewTransaction = {
  title: string;
  amount: number;
};

export default function DashboardScreen() {
  const { logout } = useAuth();
  const name = "Ali";
  const balance = 125000;

  const [transactions, setTransactions] = useState([
    { id: "1", title: "Shopping", amount: -120 },
    { id: "2", title: "Salary", amount: 2500 },
    { id: "3", title: "Coffee", amount: -8 },
  ]);

  const [editingTransactionId, setEditingTransactionId] = useState<
    string | null
  >(null);

  const editingTransaction =
    transactions.find(
      (transaction) => transaction.id === editingTransactionId,
    ) ?? null;

  const handleEdit = (id: string) => {
    setEditingTransactionId(id);
  };

  const handleDelete = (id: string) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== id),
    );
  };

  const handleAdd = (newTransaction: NewTransaction) => {
    const transaction = {
      ...newTransaction,
      id: Date.now().toString(),
    };

    setTransactions((prevTransactions) => [...prevTransactions, transaction]);
  };
  return (
    <TransactionList
      onDelete={handleDelete}
      onEdit={handleEdit}
      transactions={transactions}
      ListHeaderComponent={
        <View style={{ gap: 20, padding: 20 }}>
          <DashboardHeader name={name} />
          <BalanceCard balance={balance} />
          <AddTransactionForm
            onAdd={handleAdd}
            editingTransaction={editingTransaction}
          />
          <Pressable onPress={logout}>
            <Text>Logout</Text>
          </Pressable>
          <ImagePickerScreen />
        </View>
      }
    />
  );
}
