import { router } from "expo-router";
import { useState } from "react";
import { Alert, Dimensions, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput";
import { images } from "../../constants/images";
import { account } from "../../lib/appwrite";
import { useAuthStore } from "../../store/authStore";

const { height } = Dimensions.get("screen");

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuthStore();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await account.createEmailPasswordSession(email, password);
      const user = await account.get();
      setUser({ $id: user.$id, name: user.name, email: user.email });
      router.replace("/tabs");
    } catch (err: any) {
      Alert.alert("Login Failed", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={images.loginGraphic}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View className="flex-1 justify-end bg-white/90 px-6 pb-10 pt-20 rounded-t-3xl">
        <Text className="text-3xl font-bold text-center mb-8">Welcome Back</Text>

        <CustomInput
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <CustomInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <CustomButton
          title="Sign In"
          onPress={handleSignIn}
          isLoading={loading}
        />

        <TouchableOpacity
          onPress={() => router.push("/auth/sign-up")}
          className="mt-6"
        >
          <Text className="text-center text-blue-600">
            Don't have an account? Sign Up
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
} 