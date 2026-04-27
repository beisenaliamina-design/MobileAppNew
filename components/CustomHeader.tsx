import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function CustomHeader({ title, showBack = true }: { title: string; showBack?: boolean }) {
  const router = useRouter();

  return (
    <View className="flex-row items-center p-4 bg-white border-b border-gray-200">
      {showBack && (
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Text className="text-2xl">←</Text>
        </TouchableOpacity>
      )}
      <Text className="text-xl font-bold">{title}</Text>
    </View>
  );
} 