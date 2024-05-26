import { View, Text, Switch, StyleSheet, Alert } from "react-native";
import SettingsSection from "../UI/SettingsSection";
import Button from "../UI/Button";
import { useContext, useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { GoalContext } from "../../store/goal-context";
import IconButton from "../UI/IconButton";
import Colors from "../../constants/Colors";

const AppSettings = () => {
  const navigation = useNavigation();
  const goalsCtx = useContext(GoalContext);
  const [templateText, setTemplateText] = useState("Add");

  useEffect(() => {}, []);

  useEffect(() => {
    if (Object.keys(goalsCtx?.goalTemplate || {}).length > 0) {
      console.log(
        "APP SETTINGS",
        goalsCtx.goalTemplate,
        (Object.keys(goalsCtx?.goalTemplate) || -1) > 0
      );
      setTemplateText("Edit");
    } else {
      setTemplateText("Add");
    }
  }, [goalsCtx.goalTemplate]);

  const createGoalHandler = () => {
    if (templateText !== "Edit") {
      Alert.alert(
        "No Template Found",
        "Before creating a goal from template, make sure you have a template."
      );
      return;
    }
    goalsCtx.createGoalFromTemplate();
    Alert.alert(
      "Goal Created",
      "A new goal based on the added template has been created"
    );
  };

  const templateHandler = () => {
    navigation.navigate("AddGoal", { template: true, mode: templateText });
  };
  const deleteTemplateHandler = () => {
    goalsCtx.deleteGoalTemplate();
  };
  return (
    <SettingsSection title="App Settings">
      <View>
        <View>
          <View style={styles.autoGoalMain}>
            <Text style={styles.autoGoalMainText}>
              Create Goal from template
            </Text>
            <View style={styles.addGoalButtonContainer}>
              <IconButton icon="plus" size={24} onPress={createGoalHandler} />
            </View>
          </View>
          <Text style={styles.autoGoalSubtitle}>
            Creates a new goal from the template, making it easier to add a new
            goal daily, having some pre-defined tasks.
          </Text>
        </View>

        <View style={styles.button}>
          <Button onPress={templateHandler}>{templateText} Template</Button>
          {templateText === "Edit" && (
            <Button mode="error" onPress={deleteTemplateHandler}>
              Delete Template
            </Button>
          )}
        </View>
      </View>
      <View>
        <Text>Set template title to todays date</Text>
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
  addGoalButtonContainer: {
    margin: 8,
    paddingVertical: 2,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.primary500,
    borderRadius: 8,
  },
  button: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
});

export default AppSettings;
