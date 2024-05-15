import { FlatList, StyleSheet } from "react-native";
import GoalItem from "../components/GoalsScreen/GoalItem";
import { useContext, useLayoutEffect } from "react";
import IconButton from "../components/UI/IconButton";
import { GoalContext } from "../store/goal-context";

const AllGoals = ({ navigation }) => {
  const addNewGoalHandler = () => {
    navigation.navigate("AddGoal");
  };

  const goalsCtx = useContext(GoalContext);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: ({ tintColor }) => {
        return (
          <IconButton
            icon="plus"
            size={24}
            color={tintColor}
            style={styles.addIcon}
            onPress={addNewGoalHandler}
          />
        );
      },
    });
  }, [navigation, IconButton, addNewGoalHandler]);

  return (
    <FlatList
      data={goalsCtx.goals}
      renderItem={(itemData) => <GoalItem goal={itemData.item} />}
      keyExtractor={(item) => item.id}
    />
  );
};

const styles = StyleSheet.create({
  addIcon: {
    marginHorizontal: 16,
  },
});

export default AllGoals;
