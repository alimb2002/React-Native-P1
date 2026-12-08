import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";

import { useAuth } from "@/context/AuthContext";

import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!email.trim() || !password.trim()) {
      return;
    }

    login({
      id: "1",
      email: email.trim(),
    });
  };

  return (
    <View style={{ paddingTop: insets.top + 20 }}>
      <Text>Login</Text>
      <TextInput value={email} onChangeText={setEmail} placeholder="email" />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="password"
        secureTextEntry
      />
      <Pressable onPress={handleSubmit}>
        <Text>submit</Text>
      </Pressable>
    </View>
  );
}
