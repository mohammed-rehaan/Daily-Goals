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
      "A new goal based on the added template has been successfully created."
    );
  };

  const templateHandler = () => {
    navigation.navigate("AddGoal", { template: true, mode: templateText });
  };
  const deleteTemplateHandler = () => {
    Alert.alert(
      "Delete Template",
      "Are you sure you want to delete the template.",
      [
        {
          text: "No",
          style: "cancel",
        },
        {
          text: "Yes",
          style: "default",
          onPress: () => {
            goalsCtx.deleteGoalTemplate();
          },
        },
      ]
    );
  };
  return (
    <SettingsSection title="App Settings">
      <View style={styles.container}>
        <View>
          <View style={styles.autoGoalMain}>
            <Text style={styles.autoGoalMainText}>
              Create Goal from template
            </Text>
            <View style={styles.addGoalButtonContainer}>
              <IconButton
                icon="trash"
                size={20}
                color={templateText === "Edit" ? Colors.error : "#aaa"}
                onPress={deleteTemplateHandler}
                disabled={templateText === "Edit" ? false : true}
              />
            </View>
          </View>
          <Text style={styles.autoGoalSubtitle}>
            Creates a new goal from the template, making it easier to add a new
            goal daily, having some pre-defined tasks.
          </Text>
        </View>

        <View style={styles.buttonRow1}>
          <Button onPress={templateHandler}>{templateText} Template</Button>
          {templateText === "Edit" && (
            <Button onPress={createGoalHandler}>Create Goal</Button>
          )}
        </View>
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
    padding: 2,
  },
  buttonRow1: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  createGoalButton: {
    marginTop: 0,
  },
});

export default AppSettings;
