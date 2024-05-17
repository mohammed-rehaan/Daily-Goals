import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import GoalItem from "../components/GoalsScreen/GoalItem";
import { useContext, useLayoutEffect } from "react";
import IconButton from "../components/UI/IconButton";
import { GoalContext } from "../store/goal-context";
import Colors from "../constants/Colors";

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
    <>
      {!goalsCtx.goals.length > 0 && (
        <View style={styles.noGoals}>
          <Image
            source={require("./../assets/Images/NoGoals.png")}
            style={{
              height: 280,
              width: 280,
            }}
          />
          <Text style={styles.noGoalsText}>No Goals Found.</Text>
        </View>
      )}
      {goalsCtx.goals.length > 0 && (
        <FlatList
          data={goalsCtx.goals}
          renderItem={(itemData) => <GoalItem goal={itemData.item} />}
          keyExtractor={(item) => item.id}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  addIcon: {
    marginHorizontal: 16,
  },
  noGoals: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  noGoalsText: {
    textAlign: "center",
    color: Colors.primary900
  },
});

export default AllGoals;
