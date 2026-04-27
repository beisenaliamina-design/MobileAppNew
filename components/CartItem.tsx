import { Image, Text, TouchableOpacity, View } from "react-native";

interface CartItemProps {
  item: any;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export default function CartItem({ item, onIncrease, onDecrease, onRemove }: CartItemProps) {
  return (
    <View className="flex-row bg-white rounded-xl p-3 mb-3 items-center">
      <Image source={{ uri: item.image_url }} className="w-16 h-16 rounded-lg" />
      <View className="flex-1 ml-3">
        <Text className="text-base font-bold">{item.name}</Text>
        <Text className="text-blue-600">${item.price}</Text>
      </View>
      <View className="flex-row items-center">
        <TouchableOpacity onPress={onDecrease} className="px-3 py-2">
          <Text className="text-xl font-bold">-</Text>
        </TouchableOpacity>
        <Text className="text-base mx-2">{item.quantity}</Text>
        <TouchableOpacity onPress={onIncrease} className="px-3 py-2">
          <Text className="text-xl font-bold">+</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onRemove} className="ml-2 px-3 py-2">
          <Text className="text-lg">🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 