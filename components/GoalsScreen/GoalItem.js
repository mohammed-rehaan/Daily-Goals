import { View, Text, StyleSheet, Pressable } from "react-native";
import Colors from "../../constants/Colors";
import { useNavigation } from "@react-navigation/native";
import { formatDate, formatTime } from "../../util/date-helper";

const GoalItem = ({ goal }) => {
  const navigation = useNavigation();
  function goalItemPressed() {
    navigation.navigate("AddGoal", {
      goalId: goal.id,
    });
  }
  return (
    <Pressable
      onPress={goalItemPressed}
      style={({ pressed }) => [pressed && styles.pressed]}
    >
      <View style={styles.rootContainer}>
        <Text style={styles.title}>{goal.title}</Text>
        <View>
          <Text style={styles.date}>
            {formatDate(goal.date)} &#65293; {formatTime(goal.date)}
          </Text>
          {/* <Text style={styles.date}>{formatTime(goal.date)}</Text> */}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    marginVertical: 8,
    marginHorizontal: 16,
    paddingHorizontal: 12,
    paddingVertical: 16,
    borderRadius: 8,
    overflow: "hidden",
    // borderWidth: 2,
    // borderColor: Colors.primary900,
    backgroundColor: Colors.primary75,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  date: {
    color: Colors.primary900,
    fontSize: 12,
  },
  pressed: {
    opacity: 0.8,
  },
});

export default GoalItem;
