import { useState } from "react";
import { FlatList, Modal, Text, TouchableOpacity, View } from "react-native";

interface Customization {
  $id: string;
  name: string;
  price: number;
}

interface CustomizationModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: (selected: Customization[]) => void;
  customizations: Customization[];
  itemName: string;
}

export default function CustomizationModal({
  visible,
  onClose,
  onConfirm,
  customizations,
  itemName,
}: CustomizationModalProps) {
  const [selected, setSelected] = useState<Customization[]>([]);

  const toggleSelect = (item: Customization) => {
    const exists = selected.find(s => s.$id === item.$id);
    if (exists) {
      setSelected(selected.filter(s => s.$id !== item.$id));
    } else {
      setSelected([...selected, item]);
    }
  };

  const handleConfirm = () => {
    onConfirm(selected);
    setSelected([]);
    onClose();
  };

  const totalExtra = selected.reduce((sum, item) => sum + (item.price ?? 0), 0);
  const formatPrice = (price: number | undefined) => {
    if (price === undefined || price === null) return "0.00";
    return price.toFixed(2);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.5)" }}>
        <View style={{ backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: "80%" }}>
          <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 8 }}>Customize {itemName}</Text>
          <Text style={{ fontSize: 14, color: "#6b7280", marginBottom: 16 }}>Select extra toppings</Text>
          
          <FlatList
            data={customizations}
            keyExtractor={(item) => item.$id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingVertical: 14,
                  borderBottomWidth: 1,
                  borderBottomColor: "#e5e7eb",
                }}
                onPress={() => toggleSelect(item)}
              >
                <View>
                  <Text style={{ fontSize: 16, fontWeight: "500" }}>{item.name}</Text>
                  <Text style={{ fontSize: 12, color: "#6b7280" }}>+${formatPrice(item.price)}</Text>
                </View>
                <Text style={{ fontSize: 24 }}>{selected.find(s => s.$id === item.$id) ? "✅" : "⬜"}</Text>
              </TouchableOpacity>
            )}
          />
          
          <View style={{ marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: "#e5e7eb" }}>
            {totalExtra > 0 && (
              <Text style={{ fontSize: 16, fontWeight: "500", marginBottom: 12, textAlign: "right" }}>
                Extra: +${formatPrice(totalExtra)}
              </Text>
            )}
            <View style={{ flexDirection: "row", gap: 12 }}>
              <TouchableOpacity
                style={{ flex: 1, backgroundColor: "#e5e7eb", padding: 14, borderRadius: 8, alignItems: "center" }}
                onPress={onClose}
              >
                <Text style={{ fontWeight: "500" }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ flex: 1, backgroundColor: "#2563eb", padding: 14, borderRadius: 8, alignItems: "center" }}
                onPress={handleConfirm}
              >
                <Text style={{ color: "white", fontWeight: "600" }}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
} 