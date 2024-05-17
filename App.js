import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AllGoals from "./screens/AllGoals";
import Settings from "./screens/Settings";
import AddGoal from "./screens/AddGoal";
import { Feather } from "@expo/vector-icons";
import * as NavigationBar from "expo-navigation-bar";
import Colors from "./constants/Colors";
import GoalContextProvider from "./store/goal-context";
import { useCallback, useEffect, useState } from "react";
import { getGoalsFromDB, init } from "./util/database";
import * as SplashScreen from "expo-splash-screen";

const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();

NavigationBar.setBackgroundColorAsync(Colors.primary500);

function BottomTabNavigator() {
  return (
    <BottomTabs.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.primary500,
        },
        tabBarStyle: {
          backgroundColor: Colors.primary500,
        },
        tabBarInactiveTintColor: "#b9b9b9",
        tabBarActiveTintColor: "white",
      }}
    >
      <BottomTabs.Screen
        name="AllGoals"
        component={AllGoals}
        options={{
          title: "Your Goals",
          tabBarLabel: "Home",
          tabBarIcon: ({ size, color }) => {
            return <Feather name="home" size={size} color={color} />;
          },
        }}
      />
      <BottomTabs.Screen
        name="Settings"
        component={Settings}
        options={{
          tabBarIcon: ({ size, color }) => {
            return <Feather name="settings" size={size} color={color} />;
          },
        }}
      />
    </BottomTabs.Navigator>
  );
}

export default function App() {
  // Initialize DB
  useEffect(() => {
    async function initializeAndGetFromDB() {
      try {
        await SplashScreen.preventAutoHideAsync();
        await init();
        await getGoalsFromDB();
        SplashScreen.hideAsync();
      } catch (err) {
        console.log("In App.js", err);
      }
    }
    initializeAndGetFromDB();
  }, []);

  return (
    <>
      <StatusBar style="auto" />
      <GoalContextProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: {
                backgroundColor: Colors.primary500,
              },
            }}
          >
            <Stack.Screen
              name="BottomTab"
              component={BottomTabNavigator}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="AddGoal"
              component={AddGoal}
              options={{
                presentation: "modal",
                title: "Manage Goal",
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </GoalContextProvider>
    </>
  );
}

const styles = StyleSheet.create();
