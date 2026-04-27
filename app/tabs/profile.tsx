import { router } from "expo-router";
import { useState } from "react";
import { Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { account } from "../../lib/appwrite";
import { useAuthStore } from "../../store/authStore";

function ProfileField({ label, value, icon, onEdit }: { label: string; value: string; icon: string; onEdit?: () => void }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#ffe0b2" }}>
      <Text style={{ fontSize: 22, marginRight: 14 }}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 12, color: "#f97316", fontWeight: "500" }}>{label}</Text>
        <Text style={{ fontSize: 15, fontWeight: "500", color: "#1f2937" }}>{value || "Not provided"}</Text>
      </View>
      {onEdit && (
        <TouchableOpacity onPress={onEdit}>
          <Text style={{ color: "#f97316", fontSize: 13 }}>Edit</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function Profile() {
  const { user, setUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editPhone, setEditPhone] = useState("+7 (778) 111-7364");
  const [editAddress, setEditAddress] = useState("Petropavlovsk, Kazakhstan");

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            await account.deleteSession("current");
            setUser(null);
            router.replace("/auth/sign-in");
          } catch (err: any) {
            Alert.alert("Logout Failed", err.message);
          }
        }
      }
    ]);
  };

  const handleSaveProfile = () => {
    Alert.alert("Success", "Profile updated successfully!");
    setIsEditing(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff8f0" }}>
      {/* Header */}
      <View style={{ backgroundColor: "#f97316", paddingTop: 60, paddingBottom: 25, paddingHorizontal: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, alignItems: "center" }}>
        <View style={{ width: 85, height: 85, borderRadius: 42.5, backgroundColor: "white", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
          <Text style={{ fontSize: 45 }}>👩‍🍳</Text>
        </View>
        <Text style={{ color: "white", fontSize: 22, fontWeight: "bold" }}>{user?.name || "Food Lover"}</Text>
        <Text style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, marginTop: 4 }}>{user?.email || "No email"}</Text>
        <TouchableOpacity
          style={{ marginTop: 12, backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20 }}
          onPress={() => setIsEditing(true)}
        >
          <Text style={{ color: "white", fontSize: 12, fontWeight: "500" }}>✏️ Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Profile Info */}
      <ScrollView style={{ flex: 1, padding: 20 }}>
        <View style={{ backgroundColor: "white", borderRadius: 20, padding: 16, marginBottom: 20, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 }}>
          <ProfileField label="Name" value={user?.name || ""} icon="👤" />
          <ProfileField label="Email" value={user?.email || ""} icon="📧" />
          <ProfileField label="Phone" value={editPhone} icon="📞" />
          <ProfileField label="Address" value={editAddress} icon="📍" />
        </View>

        {/* Order History */}
        <TouchableOpacity
          style={{ backgroundColor: "white", borderRadius: 20, padding: 16, marginBottom: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 }}
          onPress={() => Alert.alert("Coming Soon", "Order history feature will be available soon")}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={{ fontSize: 24, marginRight: 12 }}>📦</Text>
            <View>
              <Text style={{ fontSize: 16, fontWeight: "bold", color: "#1f2937" }}>Order History</Text>
              <Text style={{ fontSize: 12, color: "#9ca3af" }}>View your past orders</Text>
            </View>
          </View>
          <Text style={{ fontSize: 18, color: "#f97316" }}>→</Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity
          style={{ backgroundColor: "#dc2626", paddingVertical: 14, borderRadius: 30, alignItems: "center", marginBottom: 30 }}
          onPress={handleLogout}
        >
          <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={isEditing} animationType="slide" transparent={true}>
        <View style={{ flex: 1, justifyContent: "center", backgroundColor: "rgba(0,0,0,0.5)", padding: 20 }}>
          <View style={{ backgroundColor: "white", borderRadius: 24, padding: 20 }}>
            <Text style={{ fontSize: 20, fontWeight: "bold", color: "#1f2937", marginBottom: 16 }}>✏️ Edit Profile</Text>
            
            <Text style={{ marginBottom: 4, color: "#6b7280", fontSize: 12 }}>Name</Text>
            <TextInput
              style={{ borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 12, padding: 12, marginBottom: 16, fontSize: 16 }}
              value={editName}
              onChangeText={setEditName}
            />
            
            <Text style={{ marginBottom: 4, color: "#6b7280", fontSize: 12 }}>Phone</Text>
            <TextInput
              style={{ borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 12, padding: 12, marginBottom: 16, fontSize: 16 }}
              value={editPhone}
              onChangeText={setEditPhone}
            />
            
            <Text style={{ marginBottom: 4, color: "#6b7280", fontSize: 12 }}>Address</Text>
            <TextInput
              style={{ borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 12, padding: 12, marginBottom: 24, fontSize: 16 }}
              value={editAddress}
              onChangeText={setEditAddress}
            />
            
            <View style={{ flexDirection: "row", gap: 12 }}>
              <TouchableOpacity
                style={{ flex: 1, backgroundColor: "#e5e7eb", padding: 14, borderRadius: 12, alignItems: "center" }}
                onPress={() => setIsEditing(false)}
              >
                <Text style={{ fontWeight: "500" }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ flex: 1, backgroundColor: "#f97316", padding: 14, borderRadius: 12, alignItems: "center" }}
                onPress={handleSaveProfile}
              >
                <Text style={{ color: "white", fontWeight: "600" }}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
} 