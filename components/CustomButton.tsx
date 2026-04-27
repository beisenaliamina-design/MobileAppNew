import { ActivityIndicator, Text, TouchableOpacity } from "react-native";
import { CustomButtonProps } from "../type";

export default function CustomButton({
  title,
  onPress,
  isLoading = false,
  leftIcon,
  style = "",
  textStyle = "",
}: CustomButtonProps) {
  return (
    <TouchableOpacity
      className={`bg-blue-600 rounded-lg py-3 px-4 flex-row justify-center items-center ${style}`}
      onPress={onPress}
      disabled={isLoading}
    >
      {leftIcon && <>{leftIcon}</>}
      {isLoading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text className={`text-white font-semibold text-center ${textStyle}`}>{title}</Text>
      )}
    </TouchableOpacity>
  );
} 