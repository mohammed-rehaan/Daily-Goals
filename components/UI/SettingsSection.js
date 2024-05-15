import { View, Text, StyleSheet } from "react-native";
import Colors from "../../constants/Colors";
import Label from "./Label";

const SettingsSection = ({ title, children }) => {
  return (
    <View style={styles.container}>
      <Label text={title} />
      <View style={styles.section}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 12,
    marginBottom: 24,
  },

  section: {
    padding: 8,
    backgroundColor: Colors.primary25,
    borderRadius: 10,
    elevation: 1,
  },
});

export default SettingsSection;
