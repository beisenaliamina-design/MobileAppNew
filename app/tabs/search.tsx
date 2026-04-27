import { useEffect, useState } from "react";
import { Alert, FlatList, Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import CustomizationModal from "../../components/CustomizationModel";
import { CATEGORIES_COLLECTION_ID, CUSTOMIZATIONS_COLLECTION_ID, DATABASE_ID, databases, MENU_COLLECTION_ID } from "../../lib/appwrite";
import { useCartStore } from "../../store/cartStore";

interface MenuItem {
  $id: string;
  name: string;
  price: number;
  image_url: string;
  category_id: string;
}

interface Category {
  $id: string;
  name: string;
}

interface Customization {
  $id: string;
  name: string;
  price: number;
}

export default function Search() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [filtered, setFiltered] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [customizations, setCustomizations] = useState<Customization[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    fetchMenu();
    fetchCategories();
    fetchCustomizations();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await databases.listDocuments(DATABASE_ID, MENU_COLLECTION_ID);
      setMenu(response.documents as unknown as MenuItem[]);
      setFiltered(response.documents as unknown as MenuItem[]);
    } catch (error) {
      console.error("Failed to fetch menu:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await databases.listDocuments(DATABASE_ID, CATEGORIES_COLLECTION_ID);
      setCategories([{ $id: "all", name: "All" }, ...(response.documents as unknown as Category[])]);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const fetchCustomizations = async () => {
    try {
      const response = await databases.listDocuments(DATABASE_ID, CUSTOMIZATIONS_COLLECTION_ID);
      setCustomizations(response.documents as unknown as Customization[]);
    } catch (error) {
      console.error("Failed to fetch customizations:", error);
    }
  };

  useEffect(() => {
    let filteredData = [...menu];
    if (selectedCategory && selectedCategory !== "all") {
      filteredData = filteredData.filter(item => item.category_id === selectedCategory);
    }
    if (searchQuery.trim()) {
      filteredData = filteredData.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFiltered(filteredData);
  }, [selectedCategory, searchQuery, menu]);

  const handleAddToCart = (item: MenuItem, selectedCustomizations: Customization[]) => {
    const extraPrice = selectedCustomizations.reduce((sum, c) => sum + c.price, 0);
    addItem({
      id: item.$id,
      name: item.name,
      price: (item.price ?? 0) + extraPrice,
      image_url: item.image_url,
      quantity: 1,
      customizations: selectedCustomizations.map(c => ({ id: c.$id, name: c.name, price: c.price })),
    });
    Alert.alert("Added to Cart 🛒", `${item.name}${extraPrice > 0 ? ` (+$${extraPrice.toFixed(2)} extras)` : ""}`);
  };

  const openCustomizationModal = (item: MenuItem) => {
    if (customizations.length === 0) {
      handleAddToCart(item, []);
    } else {
      setSelectedItem(item);
      setModalVisible(true);
    }
  };

  const seedDatabase = async () => {
    try {
      const { seedDatabase: runSeed } = require("../../lib/seed");
      await runSeed();
    } catch (error) {
      Alert.alert("Error", "Failed to load seed function");
    }
  };

  const formatPrice = (price: number | undefined) => {
    if (price === undefined || price === null) return "0.00";
    return price.toFixed(2);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff8f0" }}>
      {/* Header */}
      <View style={{ backgroundColor: "#f97316", paddingTop: 60, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}>
        <Text style={{ color: "white", fontSize: 24, fontWeight: "bold" }}>🍽️ Search Menu</Text>
        <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 14, marginTop: 4 }}>Find your favorite dishes</Text>
      </View>

      {/* Search Bar */}
      <View style={{ padding: 15 }}>
        <View style={{ backgroundColor: "white", borderRadius: 30, paddingHorizontal: 15, paddingVertical: 8, flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 }}>
          <Text style={{ fontSize: 18, marginRight: 8 }}>🔍</Text>
          <TextInput
            placeholder="Search dishes..."
            style={{ flex: 1, fontSize: 16, paddingVertical: 8 }}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9ca3af"
          />
          {searchQuery !== "" && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Text style={{ fontSize: 16, color: "#9ca3af" }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Load Menu Data Button */}
      <View style={{ paddingHorizontal: 15, marginBottom: 10 }}>
        <TouchableOpacity
          style={{ backgroundColor: "#22c55e", padding: 12, borderRadius: 30, alignItems: "center" }}
          onPress={seedDatabase}
        >
          <Text style={{ color: "white", fontWeight: "600", fontSize: 14 }}>📦 Load Menu Data</Text>
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={{ paddingHorizontal: 15, marginBottom: 10 }}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{
                paddingHorizontal: 18,
                paddingVertical: 8,
                marginRight: 10,
                borderRadius: 30,
                backgroundColor: selectedCategory === item.$id ? "#f97316" : "white",
                borderWidth: selectedCategory === item.$id ? 0 : 1,
                borderColor: "#e5e7eb",
              }}
              onPress={() => setSelectedCategory(item.$id)}
            >
              <Text style={{ color: selectedCategory === item.$id ? "white" : "#4b5563", fontWeight: "500", fontSize: 14 }}>
                {item.name === "All" ? "🍕 All" : item.name}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.$id}
        />
      </View>

      {/* Results Count */}
      <View style={{ paddingHorizontal: 15, paddingVertical: 8 }}>
        <Text style={{ fontSize: 12, color: "#6b7280" }}>{filtered.length} items found</Text>
      </View>

      {/* Menu List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.$id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ backgroundColor: "white", marginHorizontal: 15, marginBottom: 12, borderRadius: 20, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2, flexDirection: "row" }}
            onPress={() => openCustomizationModal(item)}
          >
            <Image source={{ uri: item.image_url }} style={{ width: 100, height: 100 }} />
            <View style={{ flex: 1, padding: 12, justifyContent: "center" }}>
              <Text style={{ fontSize: 16, fontWeight: "bold", color: "#1f2937" }}>{item.name}</Text>
              <Text style={{ fontSize: 14, color: "#f97316", fontWeight: "bold", marginTop: 4 }}>${formatPrice(item.price)}</Text>
              {customizations.length > 0 && (
                <Text style={{ fontSize: 11, color: "#9ca3af", marginTop: 4 }}>✨ Customize available</Text>
              )}
            </View>
            <View style={{ justifyContent: "center", paddingRight: 12 }}>
              <Text style={{ fontSize: 20, color: "#f97316" }}>→</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <View style={{ alignItems: "center", justifyContent: "center", paddingVertical: 50 }}>
            <Text style={{ fontSize: 48, marginBottom: 12 }}>🍽️</Text>
            <Text style={{ fontSize: 14, color: "#9ca3af" }}>No items found</Text>
            <Text style={{ fontSize: 12, color: "#cbd5e1", marginTop: 4 }}>Try a different search</Text>
          </View>
        }
      />

      {/* Customization Modal */}
      {selectedItem && (
        <CustomizationModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onConfirm={(selected) => handleAddToCart(selectedItem, selected)}
          customizations={customizations}
          itemName={selectedItem.name}
        />
      )}
    </View>
  );
} 