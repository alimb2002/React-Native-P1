import { View, Text } from "react-native";

type DashboardHeaderProps = {
  name: string;
};

const DashboardHeader = ({ name }: DashboardHeaderProps) => {
  return (
    <View>
      <Text>Hello, {name}!</Text>
      <Text>Welcome back</Text>
    </View>
  );
};

export default DashboardHeader;
