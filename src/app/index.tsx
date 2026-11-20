
import { View } from "react-native";
import FlatListElement from "./components/FlatListElement";
import PostsScreen from "../screens/PostsScreen";

export default function App() {

  return (
    <View style={{flex:1}}>
      <FlatListElement />
      <PostsScreen />
    </View>
  
  );
}

