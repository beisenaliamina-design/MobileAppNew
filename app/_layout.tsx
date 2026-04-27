import { Stack, router } from "expo-router";
import { useEffect } from "react";
import "../global.css";
import { account } from "../lib/appwrite";
import { useAuthStore } from "../store/authStore";

export default function RootLayout() {
  const { setUser, setIsLoading } = useAuthStore();

  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true);
      try {
        const user = await account.get();
        setUser({ $id: user.$id, name: user.name, email: user.email });
        router.replace("/tabs");
      } catch {
        router.replace("/auth/sign-in");
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
} 