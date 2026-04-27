import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (query.trim()) onSearch(query);
  };

  return (
    <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-2 my-3">
      <TextInput
        className="flex-1 text-base"
        placeholder="Search dishes..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={handleSubmit}
      />
      <TouchableOpacity onPress={handleSubmit}>
        <Text className="text-xl">🔍</Text>
      </TouchableOpacity>
    </View>
  );
} 