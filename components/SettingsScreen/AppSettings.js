import { View, Text, Switch, StyleSheet } from "react-native";
import SettingsSection from "../UI/SettingsSection";
import Button from "../UI/Button";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";

const AppSettings = () => {
  const [autoGenerate, setAutoGenerate] = useState(false);
  const navigation = useNavigation();

  const switchHandler = () => {
    setAutoGenerate((prevValue) => (prevValue ? false : true));
  };
  const templateHandler = () => {
    navigation.navigate("AddGoal", { type: "template" });
  };
  return (
    <SettingsSection title="App Settings">
      <View>
        <View style={styles.autoGoalMain}>
          <Text style={styles.autoGoalMainText}>Create Goal automatically</Text>
          <Switch
            value={autoGenerate}
            onValueChange={switchHandler}
            trackColor={{ false: "#767577", true: Colors.primary75 }}
            thumbColor={autoGenerate ? Colors.primary500 : "#f4f3f4"}
          />
        </View>
        <Text style={styles.autoGoalSubtitle}>
          When Enabled, A new goal will be created daily at 12.00am based on the
          provided template.
        </Text>
      </View>

      <View style={styles.button}>
        <Button onPress={templateHandler}>Add a Template</Button>
      </View>
    </SettingsSection>
  );
};

const styles = StyleSheet.create({
  autoGoalMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  autoGoalMainText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  autoGoalSubtitle: {
    fontSize: 12,
    color: "#777",
  },
  button: {
    alignItems: "flex-start",
  },
});

export default AppSettings;
