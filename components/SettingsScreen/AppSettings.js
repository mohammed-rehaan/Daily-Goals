import { View, Text, Switch, StyleSheet, Alert } from "react-native";
import SettingsSection from "../UI/SettingsSection";
import Button from "../UI/Button";
import { useContext, useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { GoalContext } from "../../store/goal-context";

const AppSettings = () => {
  const [autoGenerateGoal, setAutoGenerateGoal] = useState(false);
  const navigation = useNavigation();
  const goalsCtx = useContext(GoalContext);
  const [templateText, setTemplateText] = useState("Add");

  useEffect(() => {
    if (Object.keys(goalsCtx?.goalTemplate || {}).length > 0) {
      console.log(
        "APP SETTINGS",
        goalsCtx.goalTemplate,
        (Object.keys(goalsCtx?.goalTemplate) || -1) > 0
      );
      setTemplateText("Edit");
    }
  }, [goalsCtx.goalTemplate]);

  useEffect(() => {
    goalsCtx.setAutoCreateGoal(autoGenerateGoal);
  }, [autoGenerateGoal, goalsCtx]);

  const switchHandler = () => {
    if (templateText !== "Edit") {
      Alert.alert(
        "No Template Found",
        "Before enabling this, make sure you have added a template."
      );
      goalsCtx.setAutoCreateGoal(false);
      return;
    }
    setAutoGenerateGoal((prevValue) => (prevValue ? false : true));
  };
  const templateHandler = () => {
    navigation.navigate("AddGoal", { template: true, mode: templateText });
  };
  return (
    <SettingsSection title="App Settings">
      <View>
        <View style={styles.autoGoalMain}>
          <Text style={styles.autoGoalMainText}>Create Goal automatically</Text>
          <Switch
            value={autoGenerateGoal}
            onValueChange={switchHandler}
            trackColor={{ false: "#767577", true: Colors.primary75 }}
            thumbColor={autoGenerateGoal ? Colors.primary500 : "#f4f3f4"}
          />
        </View>
        <Text style={styles.autoGoalSubtitle}>
          When Enabled, A new goal will be created daily at 12.00am based on the
          provided template.
        </Text>
      </View>

      <View style={styles.button}>
        <Button onPress={templateHandler}>{templateText} Template</Button>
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
