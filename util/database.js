import * as SQLite from "expo-sqlite";
import { Goal } from "../models/Models";

const database = SQLite.openDatabaseSync("dailyGoals.db");

export async function init() {
  const result = await database.runAsync(
    `CREATE TABLE IF NOT EXISTS dailyGoals (
        id INTEGER PRIMARY KEY NOT NULL,
        goalTitle TEXT NOT NULL,
        tasks TEXT,
        date DATE NOT NULL
    )`
  );
  console.log("DB INIT", result);
}

export async function addNewGoalToDB(goal) {
  console.log("adddd", goal);
  const result = await database.runAsync(
    `
    INSERT INTO dailyGoals(goalTitle, tasks, date) VALUES (?,?,?)
  `,
    goal.title,
    JSON.stringify(goal.tasks),
    goal.date
  );
  return result;
  // console.log("INSERT", result);
}

export async function getGoalsFromDB() {
  const allGoals = await database.getAllAsync("SELECT * FROM dailyGoals");
  const fetchedGoals = [];
  for (const row of allGoals) {
    // Unshift adds item to the start of the array, so the recent item is added first instead of last
    fetchedGoals.unshift(
      new Goal(row.id, row.goalTitle, JSON.parse(row.tasks), row.date)
    );
  }
  console.log("FG", fetchedGoals);
  return fetchedGoals;
}

export async function updateGoalInDB(goal) {
  const updatedGoal = await database.runAsync(
    `UPDATE dailyGoals SET tasks=? WHERE id=?`,
    JSON.stringify(goal.tasks),
    goal.id
  );

  console.log("UG", updatedGoal);
  return updatedGoal;
}

export async function deleteGoalFromDB(goalId) {
  const result = await database.runAsync(
    "DELETE FROM dailyGoals WHERE id=?",
    goalId
  );

  console.log("DELETE FROM DB", result);
  return result;
}

// Close and delete Database
// database.closeAsync("dailyGoals.db").then(()=>console.log("ClosedDB"));
// SQLite.deleteDatabaseAsync("dailyGoals.db").then(()=>console.log("DeletedDatabase"))
