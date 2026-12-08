import { FlatList } from "react-native";
import TransactionItem from "./TransactionItem";

type TransactionListProps = {
  transactions: Transaction[];
  ListHeaderComponent?: React.ReactElement;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
};

type Transaction = {
  id: string;
  title: string;
  amount: number;
};

const TransactionList = ({
  transactions,
  ListHeaderComponent,
  onDelete,
  onEdit,
}: TransactionListProps) => {
  return (
    <FlatList
      data={transactions}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TransactionItem
          {...item}
          onDelete={() => onDelete(item.id)}
          onEdit={() => onEdit(item.id)}
        />
      )}
      ListHeaderComponent={ListHeaderComponent}
    />
  );
};

export default TransactionList;
