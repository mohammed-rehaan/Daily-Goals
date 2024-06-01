import * as SQLite from "expo-sqlite";
import { Goal } from "../models/Models";

const database = SQLite.openDatabaseSync("dailyGoals.db");

export async function init() {
  try {
    const result = await database?.runAsync(
      `CREATE TABLE IF NOT EXISTS dailyGoals(
        id INTEGER PRIMARY KEY NOT NULL,
        goalTitle TEXT NOT NULL,
        tasks TEXT,
        date DATE NOT NULL
      )`
    );
    await getGoalsFromDB();
    console.log("DB INIT");
    return result;
  } catch (err) {
    console.log("err", err);
  }
}

export async function addNewGoalToDB(goal) {
  const result = await database?.runAsync(
    `
    INSERT INTO dailyGoals(id, goalTitle, tasks, date) VALUES (?,?,?,?)
  `,
    goal.id,
    goal.title,
    JSON.stringify(goal.tasks),
    goal.date
  );
  return result;
}

export async function getGoalsFromDB() {
  const allGoals = await database?.getAllAsync("SELECT * FROM dailyGoals");
  console.log("ALL GOALS", allGoals?.sort((a,b)=>b.date - a.date))
  const fetchedGoals = [];
  for (const row of allGoals) {
    // Unshift adds item to the start of the array, so the recent item is added first instead of last
    fetchedGoals.push(
      new Goal(row.id, row.goalTitle, JSON.parse(row.tasks), row.date)
    );
  }
  return fetchedGoals?.sort((a,b)=>b.date - a.date);
}

export async function updateGoalInDB(goal) {
  const updatedGoal = await database?.runAsync(
    `UPDATE dailyGoals SET tasks=? WHERE id=?`,
    JSON.stringify(goal.tasks),
    goal.id
  );
  return updatedGoal;
}

export async function deleteGoalFromDB(goalId) {
  const result = await database?.runAsync(
    "DELETE FROM dailyGoals WHERE id=?",
    goalId
  );

  return result;
}

import AsyncStorage from "@react-native-async-storage/async-storage";

export async function setGoalTemplate(goal) {
  if (Object.keys(goal).length <= 0) {
    await AsyncStorage.removeItem("goalTemplate");
    return;
  }
  return await AsyncStorage.setItem("goalTemplate", JSON.stringify(goal));
}

export async function getGoalTemplate() {
  const storedGoalTemplate = await AsyncStorage.getItem("goalTemplate");
  const parsedTemplate = JSON.parse(storedGoalTemplate);
  if (!parsedTemplate) {
    console.log("No template found in storage.");
    return;
  }
  return parsedTemplate;
}

// Close and delete Database
// database.closeAsync("dailyGoals.db").then(()=>console.log("ClosedDB"));
// SQLite.deleteDatabaseAsync("dailyGoals.db").then(()=>console.log("DeletedDatabase"))
