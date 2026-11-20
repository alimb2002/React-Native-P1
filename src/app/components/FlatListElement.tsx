import { FlatList, View, Text } from "react-native";
import DashboardHeader from "./DashboardHeader";

type Transaction = {
    id: string
    title: string
    amount: number
}

const transactions: Transaction[] = [
  { id: "1", title: "Shopping", amount: -120 },
  { id: "2", title: "Salary", amount: 2500 },
  { id: "3", title: "Coffee", amount: -8 },
  { id: "4", title: "Groceries", amount: -75 },
  { id: "5", title: "Freelance work", amount: 800 },
  { id: "6", title: "Transport", amount: -25 },
];

export default function FlatListElement() {
    return (
        <FlatList
            data={transactions}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
                <View style={{flexDirection:"row", justifyContent:"space-between", marginVertical:10}}>
                    <Text>{item.title}</Text>
                    <Text style={{color: item.amount < 0 ? "red" : "green"}}>
                       {item.amount > 0 ? "+" : ""} {item.amount}
                    </Text>
                </View>
            )}
            ListHeaderComponent={<DashboardHeader />}
            ItemSeparatorComponent={() => (
                <View style={{ height:1, backgroundColor:"#ddd"}} />
            )}
            ListEmptyComponent={<Text >No transactions found.</Text>}
        />

    )
}