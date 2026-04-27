import { useState } from "react";
import { Text, TouchableOpacity } from "react-native";

export default function CartButton() {
  const [isBlinking, setIsBlinking] = useState(false);

  const handlePress = () => {
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 300);
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className={`px-4 py-2 bg-orange-500 rounded-full ${isBlinking ? "opacity-50" : "opacity-100"}`}
    >
      <Text className="text-white font-bold">🛒 Cart (0)</Text>
    </TouchableOpacity>
  );
}