import { Pressable, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

const IconButton = ({ icon, size, color, style, onPress, disabled }) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, style, pressed && styles.pressed]}
      onPress={onPress}
      disabled={disabled}
    >
      <Feather name={icon} size={size} color={color} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.5,
  },
});

export default IconButton;
