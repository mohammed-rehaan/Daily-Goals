import { useContext, useEffect, useLayoutEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View
} from "react-native";
import TaskItem from "../components/GoalsScreen/TaskItem";
import IconButton from "../components/UI/IconButton";
import TextInputWithButtons from "../components/UI/TextInputWithButtons";
import Colors from "../constants/Colors";
import { Goal, Task } from "../models/Models";
import { GoalContext } from "../store/goal-context";
import { getUniqueId } from "../util/randomIds";

const AddGoal = ({ route, navigation }) => {
  const goalId = route.params?.goalId;
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [goalTasks, setGoalTasks] = useState([]);
  const [showAddField, setShowAddField] = useState(false);
  const [isTemplate, setIsTemplate] = useState(false);
  const [tasks, setTasks] = useState([]);

  const template = route?.params?.template;
  const mode = route?.params?.mode;
  useEffect(() => {
    if (template) {
      if (mode === "Add") {
        setIsTemplate(true);
      } else if (mode === "Edit") {
        setIsTemplate(true);
        setTasks(goalsCtx?.goalTemplate?.tasks || []);
        setGoalTasks(goalsCtx?.goalTemplate?.tasks || []);
        setNewGoalTitle(goalsCtx?.goalTemplate?.title || "");
      }
    }
  }, [template, mode, goalsCtx?.goalTemplate]);

  const goalsCtx = useContext(GoalContext);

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
    const task = new Task(getUniqueId(), val);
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
    if (isTemplate) {
      goalsCtx.addGoalTemplate({ title: newGoalTitle, tasks: goalTasks });
    } else {
      goalsCtx.addGoal(
        new Goal(getUniqueId(), newGoalTitle, goalTasks, Date.now())
      );
    }
    navigation.goBack();
  }

  function deleteGoalHandler() {
    let prompt;
    Alert.alert(
      "Delete goal?",
      "Are you sure you want to delete this goal. Any existing tasks will also be deleted.",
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
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="padding"
      keyboardVerticalOffset={100}
    >
      <View style={styles.container}>
        {!tasks?.length > 0 && goalId && (
          <View style={styles.noTasksContainer}>
            <Image
              source={require("./../assets/Images/NoTasks.png")}
              style={styles.noTasksImage}
            />
            <Text style={styles.noTasksText}>Your task list is empty.</Text>
          </View>
        )}
        {!goalId && (
          <TextInputWithButtons
            value={newGoalTitle}
            label={`${
              isTemplate
                ? "Template Title (This'll be the Goal Title)"
                : "Goal Title"
            } `}
            getTextInputValue={setNewGoalTitle}
            buttons={false}
            placeholder="Ex: Fri, 25 May or Goal for Friday"
          />
        )}
        {tasks?.length > 0 && (
          <FlatList
            data={tasks}
            renderItem={(itemData) => (
              <TaskItem
                task={itemData.item}
                goalId={goalId}
                setTasksHandler={setTasks}
                setGoalTasksHandler={setGoalTasks}
              />
            )}
            keyExtractor={(item) => item.id}
          />
        )}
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
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  button: {
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 4,
  },
  noTasksContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  noTasksImage: {
    height: 280,
    width: 280,
  },
  noTasksText: {
    textAlign: "center",
    marginBottom: 24,
    color: Colors.primary900,
  },
});

export default AddGoal;
