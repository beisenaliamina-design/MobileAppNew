import { ID } from "appwrite";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput";
import { images } from "../../constants/images";
import { account, DATABASE_ID, databases, USERS_COLLECTION_ID } from "../../lib/appwrite";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const user = await account.create(ID.unique(), email, password, name);
      await databases.createDocument(
        DATABASE_ID,
        USERS_COLLECTION_ID,
        ID.unique(),
        {
          name,
          email,
          accountId: user.$id,
        }
      );
      Alert.alert("Success", "Account created. Please sign in.");
      router.replace("/auth/sign-in");
    } catch (err: any) {
      Alert.alert("Sign Up Failed", err.message);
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
        <Text className="text-3xl font-bold text-center mb-8">Create Account</Text>

        <CustomInput label="Name" placeholder="Enter your name" value={name} onChangeText={setName} />
        <CustomInput label="Email" placeholder="Enter your email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <CustomInput label="Password" placeholder="Enter your password" value={password} onChangeText={setPassword} secureTextEntry />

        <CustomButton title="Sign Up" onPress={handleSignUp} isLoading={loading} />

        <TouchableOpacity onPress={() => router.push("/auth/sign-in")} className="mt-6">
          <Text className="text-center text-blue-600">Already have an account? Sign In</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
} 