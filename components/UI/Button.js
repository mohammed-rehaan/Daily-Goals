import { View, Text, Pressable, StyleSheet } from "react-native";
import React from "react";
import IconButton from "./IconButton";
import Colors from "../../constants/Colors";

const Button = ({ children, onPress, mode }) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        mode === "error" ? styles.error : styles.default,
      ]}
      onPress={onPress}
    >
      <View>
        <Text>{children}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginVertical: 12,
    marginRight: 8,
    borderWidth: 1,
  },
  default: {
    backgroundColor: Colors.primary75,
    borderColor: Colors.primary500,
  },
  error: {
    backgroundColor: Colors.error75,
    borderColor: Colors.error,
  },
  pressed: {
    opacity: 0.5,
  },
});

export default Button;
