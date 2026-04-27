import { Alert, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { useCartStore } from "../../store/cartStore";

export default function Cart() {
  const { items, increaseQty, decreaseQty, removeItem, getTotalItems, getTotalPrice, clearCart, checkout } = useCartStore();

  const handleCheckout = () => {
    checkout();
  };

  const handleClearCart = () => {
    Alert.alert("Clear Cart", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", onPress: () => clearCart(), style: "destructive" }
    ]);
  };

  const formatPrice = (price: number | undefined) => {
    if (price === undefined || price === null) return "0.00";
    return price.toFixed(2);
  };

  if (items.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: "white" }}>
        <View style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: "#e5e7eb" }}>
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>Cart</Text>
        </View>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 48, marginBottom: 16 }}>🛒</Text>
          <Text style={{ fontSize: 18, color: "#6b7280" }}>Your cart is empty</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <View style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: "#e5e7eb", backgroundColor: "white", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Cart</Text>
        <TouchableOpacity onPress={handleClearCart}>
          <Text style={{ color: "#dc2626", fontWeight: "500" }}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <View style={{ flexDirection: "row", backgroundColor: "white", margin: 12, padding: 12, borderRadius: 12, alignItems: "center" }}>
            <Image source={{ uri: item.image_url }} style={{ width: 60, height: 60, borderRadius: 8 }} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.name}</Text>
              <Text style={{ fontSize: 14, color: "#2563eb" }}>${formatPrice(item.price)}</Text>
              {item.customizations && item.customizations.length > 0 && (
                <Text style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>
                  + {item.customizations.map(c => c.name).join(", ")}
                </Text>
              )}
            </View>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TouchableOpacity onPress={() => decreaseQty(item.id, item.customizations)} style={{ padding: 8 }}>
                <Text style={{ fontSize: 20 }}>-</Text>
              </TouchableOpacity>
              <Text style={{ fontSize: 16, marginHorizontal: 8 }}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => increaseQty(item.id, item.customizations)} style={{ padding: 8 }}>
                <Text style={{ fontSize: 20 }}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removeItem(item.id, item.customizations)} style={{ marginLeft: 8, padding: 8 }}>
                <Text style={{ fontSize: 18 }}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View style={{ backgroundColor: "white", margin: 12, padding: 16, borderRadius: 12, marginBottom: 30 }}>
            <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 12 }}>Payment Summary</Text>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
              <Text>Total Items</Text>
              <Text>{getTotalItems()}</Text>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
              <Text>Subtotal</Text>
              <Text>${formatPrice(getTotalPrice())}</Text>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
              <Text>Delivery Fee</Text>
              <Text>$2.99</Text>
            </View>
            <View style={{ height: 1, backgroundColor: "#e5e7eb", marginVertical: 12 }} />
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 16 }}>
              <Text style={{ fontWeight: "bold" }}>Total</Text>
              <Text style={{ fontWeight: "bold", color: "#2563eb" }}>${(getTotalPrice() + 2.99).toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              style={{ backgroundColor: "#2563eb", padding: 14, borderRadius: 8, alignItems: "center" }}
              onPress={handleCheckout}
            >
              <Text style={{ color: "white", fontWeight: "600" }}>Checkout →</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
} 