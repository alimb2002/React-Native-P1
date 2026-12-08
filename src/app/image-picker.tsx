import { useState } from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";
import {
  requestNotificationPermission,
  scheduleNotification,
} from "@/services/notificationService";

export default function ImagePickerScreen() {
  const handleNotification = async () => {
    const granted = await requestNotificationPermission();

    if (!granted) {
      alert("Notification permission denied.");
      return;
    }

    await scheduleNotification();
    alert("Notification scheduled for 5 seconds from now.");
  };
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permission to access photos is required.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Camera permission is required.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose a photo</Text>

      <Pressable style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Open Gallery</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={takePhoto}>
        <Text style={styles.buttonText}>Take Photo</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={handleNotification}>
        <Text style={styles.buttonText}>Schedule Notification</Text>
      </Pressable>

      {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  image: {
    width: 250,
    height: 250,
    marginTop: 24,
    borderRadius: 12,
  },
});
