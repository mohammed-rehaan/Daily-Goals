import { useContext, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { GoalContext } from "../../store/goal-context";
import Colors from "../../constants/Colors";
import IconButton from "../UI/IconButton";
import Checkbox from "expo-checkbox";

const TaskItem = ({ goalId, task, setTasksHandler, setGoalTasksHandler }) => {
  const goalsCtx = useContext(GoalContext);
  const [checked, setChecked] = useState(task.checked);
  function handleCheckItem(isChecked) {
    setChecked(isChecked);
    goalsCtx.checkTaskItemHandler(goalId, task.id, isChecked);
  }
  function handleDeleteItem() {
    if (!goalId) {
      setTasksHandler((prevTasks) => {
        return prevTasks.filter((singleTask) => singleTask.id !== task.id);
      });
      setGoalTasksHandler((prevTasks) => {
        return prevTasks.filter((singleTask) => singleTask.id !== task.id);
      });
      // goalsCtx.deleteTaskHandler("template", null, task.id);
      return;
    }
    goalsCtx.deleteTaskHandler(goalId, task.id);
  }
  return (
    <View style={styles.taskContainer}>
      {goalId && (
        <Checkbox
          style={styles.checkbox}
          value={checked}
          onValueChange={handleCheckItem}
          color={checked ? Colors.primary700 : undefined}
        />
      )}
      <Text style={[styles.taskTitle, checked && styles.taskTitleChecked]}>
        {task.title}
      </Text>
      {task.id && (
        <IconButton
          icon="trash"
          size={18}
          color={Colors.error}
          onPress={handleDeleteItem}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  taskContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 10,
    padding: 6,
    borderWidth: 1,
    borderColor: Colors.primary150,
    marginBottom: 8,
    // backgroundColor: Colors.primary25,
  },
  taskTitle: {
    flex: 1,
    marginHorizontal: 8,
  },
  taskTitleChecked: {
    textDecorationLine: "line-through",
  },
  checkbox: {
    height: 16,
    width: 16,
  },
});

export default TaskItem;
