import { router } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { account } from "../../lib/appwrite";
import { useAuthStore } from "../../store/authStore";

export default function Home() {
  const { user, setUser } = useAuthStore();

  const handleLogout = async () => {
    await account.deleteSession("current");
    setUser(null);
    router.replace("/auth/sign-in");
  };

  // 特色推荐
  const featuredDishes = [
    { id: 1, name: "Margherita Pizza", price: "$12.99", image: "https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg?w=150", rating: 4.8 },
    { id: 2, name: "Cheeseburger", price: "$8.99", image: "https://images.pexels.com/photos/2983098/pexels-photo-2983098.jpeg?w=150", rating: 4.6 },
    { id: 3, name: "Spaghetti", price: "$11.99", image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?w=150", rating: 4.7 },
    { id: 4, name: "Caesar Salad", price: "$7.99", image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?w=150", rating: 4.5 },
  ];

  // 分类
  const categories = [
    { id: 1, name: "Pizza", icon: "🍕", color: "#ef4444" },
    { id: 2, name: "Burger", icon: "🍔", color: "#f59e0b" },
    { id: 3, name: "Pasta", icon: "🍝", color: "#10b981" },
    { id: 4, name: "Salad", icon: "🥗", color: "#22c55e" },
    { id: 5, name: "Drinks", icon: "🥤", color: "#3b82f6" },
    { id: 6, name: "Dessert", icon: "🍰", color: "#ec4899" },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff8f0" }} showsVerticalScrollIndicator={false}>
      
      {/* 顶部欢迎区域 */}
      <View style={{ backgroundColor: "#f97316", paddingTop: 60, paddingBottom: 25, paddingHorizontal: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View>
            <Text style={{ color: "white", fontSize: 14, opacity: 0.9 }}>Good day,</Text>
            <Text style={{ color: "white", fontSize: 24, fontWeight: "bold" }}>{user?.name || "Food Lover"}! 👨‍🍳</Text>
            <Text style={{ color: "white", fontSize: 14, opacity: 0.9, marginTop: 4 }}>What are you craving today?</Text>
          </View>
          <View style={{ backgroundColor: "white", padding: 12, borderRadius: 50 }}>
            <Text style={{ fontSize: 24 }}>🍽️</Text>
          </View>
        </View>
      </View>

      {/* 搜索快捷入口 */}
      <TouchableOpacity
        style={{ margin: 15, backgroundColor: "white", padding: 12, borderRadius: 30, flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 }}
        onPress={() => router.push("/tabs/search")}
      >
        <Text style={{ fontSize: 20, marginRight: 10 }}>🔍</Text>
        <Text style={{ color: "#9ca3af", flex: 1 }}>Search for your favorite food...</Text>
        <Text style={{ color: "#f97316" }}>Search</Text>
      </TouchableOpacity>

      {/* 分类快速筛选 */}
      <View style={{ paddingHorizontal: 15, marginBottom: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", color: "#1f2937", marginBottom: 12 }}>📂 Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={{ alignItems: "center", marginRight: 20 }}
              onPress={() => router.push("/tabs/search")}
            >
              <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: cat.color, alignItems: "center", justifyContent: "center" }}>
                <Text style={{ fontSize: 28 }}>{cat.icon}</Text>
              </View>
              <Text style={{ fontSize: 12, marginTop: 6, color: "#4b5563", fontWeight: "500" }}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 今日特惠 */}
      <View style={{ marginHorizontal: 15, marginBottom: 20, backgroundColor: "#fef3c7", borderRadius: 20, padding: 15, flexDirection: "row", alignItems: "center" }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 12, color: "#d97706" }}>🔥 LIMITED OFFER</Text>
          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#92400e", marginTop: 4 }}>20% OFF</Text>
          <Text style={{ fontSize: 12, color: "#92400e", marginTop: 2 }}>on your first order!</Text>
        </View>
        <Text style={{ fontSize: 50 }}>🎉</Text>
      </View>

      {/* 热门推荐 */}
      <View style={{ paddingHorizontal: 15, marginBottom: 20 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#1f2937" }}>🔥 Popular Now</Text>
          <TouchableOpacity onPress={() => router.push("/tabs/search")}>
            <Text style={{ color: "#f97316", fontSize: 12 }}>See all →</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {featuredDishes.map((dish) => (
            <TouchableOpacity
              key={dish.id}
              style={{ backgroundColor: "white", borderRadius: 16, marginRight: 15, padding: 12, width: 150, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 }}
              onPress={() => router.push("/tabs/search")}
            >
              <Image source={{ uri: dish.image }} style={{ width: 120, height: 100, borderRadius: 12 }} />
              <Text style={{ fontSize: 14, fontWeight: "bold", marginTop: 8 }}>{dish.name}</Text>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                <Text style={{ fontSize: 14, color: "#f97316", fontWeight: "bold" }}>{dish.price}</Text>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Text style={{ fontSize: 10, color: "#fbbf24" }}>⭐</Text>
                  <Text style={{ fontSize: 10, color: "#6b7280", marginLeft: 2 }}>{dish.rating}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 快速操作 */}
      <View style={{ paddingHorizontal: 15, flexDirection: "row", gap: 12, marginBottom: 20 }}>
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: "#f97316", paddingVertical: 14, borderRadius: 30, alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 8 }}
          onPress={() => router.push("/tabs/cart")}
        >
          <Text style={{ fontSize: 18 }}>🛒</Text>
          <Text style={{ color: "white", fontWeight: "600", fontSize: 14 }}>View Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: "#1f2937", paddingVertical: 14, borderRadius: 30, alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 8 }}
          onPress={() => router.push("/tabs/profile")}
        >
          <Text style={{ fontSize: 18 }}>👤</Text>
          <Text style={{ color: "white", fontWeight: "600", fontSize: 14 }}>My Profile</Text>
        </TouchableOpacity>
      </View>

      {/* 退出按钮 */}
      <TouchableOpacity
        style={{ marginHorizontal: 15, marginBottom: 30, backgroundColor: "#dc2626", paddingVertical: 12, borderRadius: 30, alignItems: "center" }}
        onPress={handleLogout}
      >
        <Text style={{ color: "white", fontWeight: "500", fontSize: 14 }}>Logout</Text>
      </TouchableOpacity>

    </ScrollView>
  );
} 