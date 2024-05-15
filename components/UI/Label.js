import { View, Text, StyleSheet } from "react-native";

const Label = ({text}) => {
  return <Text style={styles.title}>{text}</Text>;
};

const styles = StyleSheet.create({
  title: {
    paddingHorizontal: 8,
    marginVertical: 2,
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    fontSize: 10,
    color: "gray",
    fontWeight: "bold",
    marginTop: 8
  },
});

export default Label;
