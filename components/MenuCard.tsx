import { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  image_url: string;
}

interface MenuCardProps {
  item: MenuItem;
  onPress: () => void;
}

export default function MenuCard({ item, onPress }: MenuCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <TouchableOpacity
      style={{ backgroundColor: "white", borderRadius: 12, marginBottom: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}
      onPress={onPress}
    >
      {imageError ? (
        <View style={{ width: "100%", height: 150, backgroundColor: "#e5e7eb", alignItems: "center", justifyContent: "center" }}>
          <Text style={{ fontSize: 40 }}>🍽️</Text>
        </View>
      ) : (
        <Image source={{ uri: item.image_url }} style={{ width: "100%", height: 150 }} onError={() => setImageError(true)} />
      )}
      <View style={{ padding: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.name}</Text>
        <Text style={{ fontSize: 14, color: "#2563eb", marginTop: 4 }}>${item.price}</Text>
      </View>
    </TouchableOpacity>
  );
} 