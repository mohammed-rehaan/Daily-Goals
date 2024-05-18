import { View, Text, TextInput, StyleSheet } from "react-native";
import IconButton from "./IconButton";
import Label from "./Label";
import Colors from "../../constants/Colors";
import { useEffect, useState } from "react";

const TextInputWithButtons = ({
  confirmHandler,
  cancelHandler,
  label,
  buttons = true, // Defaults to true
  getTextInputValue = () => {}, // Defaults to empty function
  placeholder = "",
  value = "",
}) => {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (inputValue === "") {
      setInputValue(value);
    }
  }, [value]);

  function textChangeHandler(val) {
    console.log("HAndler", val);
    setInputValue(val);
    // This below function can be used to get the value inside the parent if there are no buttons rendered(In which case the handlers wont execute).
    getTextInputValue(val);
  }
  return (
    <View>
      <Label text={label} />
      <TextInput
        style={styles.textInput}
        onChangeText={textChangeHandler}
        placeholder={placeholder}
        value={inputValue}
      />
      {buttons && (
        <View style={styles.buttonContainer}>
          <IconButton
            style={styles.button}
            icon="x"
            size={24}
            onPress={cancelHandler}
          />
          <IconButton
            style={[styles.button, { backgroundColor: Colors.primary75 }]}
            icon="check"
            size={24}
            onPress={confirmHandler.bind(this, inputValue)}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    textTransform: "uppercase",
    fontSize: 12,
    fontWeight: "bold",
  },
  textInput: {
    backgroundColor: Colors.primary25,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  button: {
    borderWidth: 1,
    marginVertical: 6,
    marginHorizontal: 2,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
});

export default TextInputWithButtons;
