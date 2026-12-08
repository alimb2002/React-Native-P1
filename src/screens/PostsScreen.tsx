import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Pressable,
} from "react-native";

import { useCallback, useEffect, useRef, useState } from "react";
import { getPosts, type Post } from "@/api/posts";
import { useRouter, useFocusEffect } from "expo-router";

export default function PostsScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const controllerRef = useRef<AbortController | null>(null);
  const isLoadingMoreRef = useRef(false);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      console.log("Posts screen focused");

      return () => {
        console.log("Posts screen lost focus");
      };
    }, []),
  );

  // Initial loading, retry and refresh
  const fetchPosts = useCallback(
    async (isRefresh = false, requestedPage = 1) => {
      // Cancel any previous request
      controllerRef.current?.abort();

      // Create a fresh controller
      const controller = new AbortController();
      controllerRef.current = controller;

      // Reset pagination loading state
      isLoadingMoreRef.current = false;
      setIsLoadingMore(false);

      if (isRefresh) {
        setIsRefreshing(true);
        setRefreshError(null);
      } else {
        setIsLoading(true);
        setError(null);
      }

      try {
        const data = await getPosts(requestedPage, controller.signal);

        setPosts(data);
        setPage(requestedPage);
        setHasMore(data.length === 10);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        if (isRefresh) {
          setRefreshError("Couldn't refresh posts. Please try again.");
        } else {
          setError(
            error instanceof Error ? error.message : "Something went wrong",
          );
        }
      } finally {
        if (
          controllerRef.current === controller &&
          !controller.signal.aborted
        ) {
          if (isRefresh) {
            setIsRefreshing(false);
          } else {
            setIsLoading(false);
          }
        }
      }
    },
    [],
  );

  // Initial request and cleanup
  useFocusEffect(
    useCallback(() => {
      fetchPosts();

      return () => {
        controllerRef.current?.abort();
      };
    }, [fetchPosts]),
  );

  // Pull-to-refresh
  const handleRefresh = () => {
    setPage(1);
    setHasMore(true);
    fetchPosts(true, 1);
  };

  // Infinite scrolling
  const loadMorePosts = async () => {
    if (isLoadingMoreRef.current || !hasMore || isRefreshing || isLoading) {
      return;
    }

    isLoadingMoreRef.current = true;
    setIsLoadingMore(true);

    const nextPage = page + 1;

    // Cancel any previous request
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const newPosts = await getPosts(nextPage, controller.signal);

      // Append new posts to the existing list
      setPosts((prevPosts) => [...prevPosts, ...newPosts]);

      setPage(nextPage);

      // Stop pagination when there are no more posts
      if (newPosts.length < 10) {
        setHasMore(false);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      console.log("Failed to load more posts:", error);
    } finally {
      if (controllerRef.current === controller) {
        isLoadingMoreRef.current = false;
        setIsLoadingMore(false);
      }
    }
  };

  // Initial loading screen
  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  // Initial error screen
  if (error) {
    return (
      <View>
        <Text>{error}</Text>

        <Pressable onPress={() => fetchPosts(false, 1)}>
          <Text>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/posts/${item.id}`)}
            style={{ padding: 16 }}
          >
            <Text>{item.title}</Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text>No posts found.</Text>}
        refreshing={isRefreshing}
        onRefresh={handleRefresh}
        ListHeaderComponent={
          refreshError ? (
            <Text style={{ color: "red", padding: 12 }}>{refreshError}</Text>
          ) : undefined
        }
        onEndReached={loadMorePosts}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isLoadingMore ? <ActivityIndicator size="small" /> : undefined
        }
      />
    </View>
  );
}
