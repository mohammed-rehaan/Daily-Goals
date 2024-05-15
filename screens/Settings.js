import { View, StyleSheet } from "react-native";
import AppSettings from "../components/SettingsScreen/AppSettings";
import Preferences from "../components/SettingsScreen/Preferences";

const Settings = () => {
  return (
    <View style={styles.container}>
      {/* Add this preferences Later */}
      {/* <Preferences /> */}
      <AppSettings />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 8,
  },
});

export default Settings;
