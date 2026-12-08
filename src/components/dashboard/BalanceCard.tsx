import { View, Text } from "react-native";
type BalanceCardProps = {
  balance: number;
};

const BalanceCard = ({ balance }: BalanceCardProps) => {
  return (
    <View>
      <Text>Balance: {balance.toLocaleString()}</Text>
    </View>
  );
};

export default BalanceCard;
