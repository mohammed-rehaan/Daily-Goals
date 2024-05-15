import { Text, TextInput, StyleSheet } from "react-native";
import React from "react";
import SettingsSection from "../UI/SettingsSection";

const Preferences = () => {
  return (
    <SettingsSection title="Preferences">
      <Text>Name</Text>
      <TextInput placeholder="Enter Name"  style={styles.textInput} />
    </SettingsSection>
  );
};

const styles = StyleSheet.create({
    textInput:{
        backgroundColor: 'white',
        paddingVertical: 4,
        paddingHorizontal: 8,
        margin: 6,
        borderRadius: 10,
    }
});

export default Preferences;
