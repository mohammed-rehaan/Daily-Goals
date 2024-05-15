import { View, StyleSheet, Alert, FlatList } from "react-native";
import TextInputWithButtons from "../components/UI/TextInputWithButtons";
import IconButton from "../components/UI/IconButton";
import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { Goal, Task } from "../models/Models";
import { GoalContext } from "../store/goal-context";
import Colors from "../constants/Colors";
import TaskItem from "../components/GoalsScreen/TaskItem";

const AddGoal = ({ route, navigation }) => {
  const goalId = route.params?.goalId;
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [goalTasks, setGoalTasks] = useState([]);
  const [showAddField, setShowAddField] = useState(false);

  const goalsCtx = useContext(GoalContext);

  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    if (goalId) {
      setTasks(goalsCtx.getTasks(goalId));
    }
  }, [goalId, setTasks, goalsCtx]);

  let navigatorOptions;
  if (!goalId) {
    navigatorOptions = {
      headerRight: ({ tintColor }) => (
        <IconButton
          icon="check"
          size={24}
          color={tintColor}
          onPress={createNewGoalHandler}
        />
      ),
    };
  } else {
    navigatorOptions = {
      headerRight: () => (
        <IconButton
          icon="trash"
          size={20}
          color={Colors.error}
          onPress={deleteGoalHandler}
        />
      ),
    };
  }

  useLayoutEffect(() => {
    navigation.setOptions(navigatorOptions);
  }, [navigation, navigatorOptions]);

  function confirmHandler(val) {
    if (!val) {
      Alert.alert("Empty Title!", "Task title cannot be empty");
      return;
    }

    const task = new Task(Date.now() + Math.random().toString(), val);
    // ========== For New Goal ==========
    if (!goalId) {
      setGoalTasks((prev) => [...prev, task]);
      setTasks((prevTasks) => [...prevTasks, task]);
    } else {
      goalsCtx.updateGoalTasks(goalId, task);
    }
    setShowAddField(false);
  }

  function createNewGoalHandler() {
    if (!newGoalTitle) {
      Alert.alert(
        "Empty Title!",
        "Goal title cannot be empty. Please provide a title."
      );
      return;
    }
    goalsCtx.addGoal(
      new Goal(Date.now() + Math.random().toString(), newGoalTitle, goalTasks)
    );
    navigation.goBack();
  }

  function deleteGoalHandler() {
    console.log("Delete Test Prompt");
    let prompt;
    Alert.alert(
      "Delete goal?",
      "Are you sure you want to delete this goal. All the tasks will also be deleted",
      [
        {
          text: "No",
          style: "cancel",
        },
        {
          text: "Yes",
          style: "default",
          onPress: () => {
            goalsCtx.removeGoal(goalId);
            navigation.goBack();
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      {!goalId && (
        <TextInputWithButtons
          label="Goal Title"
          getTextInputValue={setNewGoalTitle}
          buttons={false}
          placeholder="Ex: Fri, 25 May or Goal for Friday"
        />
      )}
      <FlatList
        data={tasks}
        renderItem={(itemData) => (
          <TaskItem task={itemData.item} goalId={goalId} />
        )}
        keyExtractor={(item) => item.id}
      />
      {!showAddField && (
        <IconButton
          style={styles.button}
          icon="plus"
          size={24}
          onPress={() => {
            setShowAddField((prevValue) => (prevValue ? false : true));
          }}
        />
      )}
      {showAddField && (
        <TextInputWithButtons
          label="Add Task"
          cancelHandler={() => setShowAddField(false)}
          confirmHandler={confirmHandler}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  button: {
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 4,
  },
});

export default AddGoal;
