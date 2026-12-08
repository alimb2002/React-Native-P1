import { getPost, Post } from "@/api/posts";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function PostDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const postId = Number(id);

  const isValidId =
    typeof id === "string" &&
    /^\d+$/.test(id) &&
    Number.isSafeInteger(postId) &&
    postId > 0;

  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPost(null);

    if (!isValidId) {
      setError("Invalid post ID.");
      setIsLoading(false);
      return;
    }
    const controller = new AbortController();
    async function fetchPost() {
      try {
        setIsLoading(true);
        setError(null);

        const data = await getPost(postId, controller.signal);
        setPost(data);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchPost();

    return () => controller.abort();
  }, [id, isValidId, postId]);

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return <Text>{error}</Text>;
  }

  if (!post) {
    return <Text>Post not found</Text>;
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text>Go Back</Text>
      </Pressable>
      <Text style={styles.title}>{post.title}</Text>
      <Text>{post.body}</Text>
      <Text style={styles.id}>Post ID: {post.id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  id: {
    color: "gray",
  },
});
