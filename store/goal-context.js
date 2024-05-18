import { createContext, useEffect, useState } from "react";
import {
  addNewGoalToDB,
  deleteGoalFromDB,
  getGoalsFromDB,
  updateGoalInDB,
} from "../util/database";

export const GoalContext = createContext({
  goals: [],
  goalTemplate: {},
  createGoalAutomatically: false,
  addGoal: () => {},
  removeGoal: () => {},
  updateGoalTasks: () => {},
  getTasks: () => {},
  checkTaskItemHandler: () => {},
  deleteTaskHandler: () => {},
  addGoalTemplate: () => {},
  setAutoCreateGoal: () => {},
});

export default GoalContextProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);
  const [template, setTemplate] = useState();
  const [createGoalAutomatically, setCreateGoalAutomatically] = useState(false);

  // Get goals from DB and set the goals array to the fetched goals when the app is executed for the first time.
  useEffect(() => {
    getGoalsFromDB().then((goals) => {
      setGoals(goals);
    });
  }, []);

  function addGoalHandler(goal) {
    setGoals((prevGoals) => [goal, ...prevGoals]);
    addNewGoalToDB(goal);
  }

  function removeGoalHandler(goalId) {
    if (!goalId) return;
    setGoals((prevGoals) => prevGoals.filter((goal) => goal.id !== goalId));
    console.log("removeGoalHandler");
    deleteGoalFromDB(goalId);
  }

  function updateGoalTasksHandler(goalId, task) {
    if (!goalId) return;
    const foundGoal = goals.find((currGoal) => currGoal.id === goalId);
    if (foundGoal) {
      foundGoal.tasks.push(task);
    } else {
      console.log("goal-context.js - No goal found with that ID");
    }
    console.log("updateGoalHandler");
    console.log("Taskssssss", foundGoal);
    updateGoalInDB(foundGoal);
  }

  function getTasks(goalId) {
    if (!goalId) return;
    const tasks = goals.find((goal) => goal.id === goalId)?.tasks;
    console.log("getTasks", tasks);
    return tasks;
  }

  function checkTaskItemHandler(goalId, taskId, checkedVal) {
    if (!goalId || !taskId) {
      console.log("Empty goal or task Id");
      return;
    }
    const findGoal = goals.find((goal) => goal.id === goalId);
    const findTask = findGoal.tasks.find((task) => task.id === taskId);
    findTask.checked = checkedVal;
    console.log("checkTaskItemHandler", findGoal);
    updateGoalInDB(findGoal);
  }

  function deleteTaskHandler(goalId, taskId) {
    if (!goalId || !taskId) {
      console.log("Empty goal or task Id");
      return;
    }
    console.log("deleteTaskHandler");

    const goalIndex = goals.findIndex((goal) => goal.id === goalId);
    const extractedGoal = goals[goalIndex];
    setGoals((prevGoals) => prevGoals.splice(goalIndex, 1));
    extractedGoal.tasks = extractedGoal.tasks?.filter(
      (task) => task.id !== taskId
    );

    console.log("EXTRACTED GOAL", extractedGoal);
    updateGoalInDB(extractedGoal);
    setGoals((prevGoals) => {
      const updatedGoals = [...prevGoals];
      updatedGoals[goalIndex] = extractedGoal;
      return updatedGoals;
    });
  }

  // Pending, Will complete after adding Database.
  function addGoalTemplate(goal) {
    if (!goal) return;
    setTemplate(goal);
    console.log("template", goal);
  }

  function setAutoCreateGoal(val) {
    setCreateGoalAutomatically(val);
  }

  const value = {
    goals: goals,
    goalTemplate: template,
    createGoalAutomatically: createGoalAutomatically,
    addGoal: addGoalHandler,
    removeGoal: removeGoalHandler,
    updateGoalTasks: updateGoalTasksHandler,
    getTasks: getTasks,
    checkTaskItemHandler: checkTaskItemHandler,
    deleteTaskHandler: deleteTaskHandler,
    addGoalTemplate: addGoalTemplate,
    setAutoCreateGoal: setAutoCreateGoal,
  };
  return <GoalContext.Provider value={value}>{children}</GoalContext.Provider>;
};
