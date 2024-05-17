import { View, Text, Pressable, StyleSheet } from "react-native";
import React from "react";
import IconButton from "./IconButton";
import Colors from "../../constants/Colors";

const Button = ({ children, onPress }) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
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
    backgroundColor: Colors.primary75,
    borderRadius: 8,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: Colors.primary500,
  },
  pressed: {
    opacity: 0.5,
  },
});

export default Button;
