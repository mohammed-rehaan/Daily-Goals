import { createContext, useEffect, useState } from "react";
import {
  addNewGoalToDB,
  deleteGoalFromDB,
  getGoalTemplate,
  getGoalsFromDB,
  setGoalTemplate,
  updateGoalInDB,
} from "../util/database";
import { Goal } from "../models/Models";
import { getUniqueId } from "../util/randomIds";

export const GoalContext = createContext({
  goals: [],
  goalTemplate: {},
  addGoal: () => {},
  removeGoal: () => {},
  updateGoalTasks: () => {},
  getTasks: () => {},
  checkTaskItemHandler: () => {},
  deleteTaskHandler: () => {},
  addGoalTemplate: () => {},
  deleteGoalTemplate: () => {},
  createGoalFromTemplate: () => {},
});

export default GoalContextProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);
  const [template, setTemplate] = useState();

  // Get goals from DB and set the goals array to the fetched goals when the app is executed for the first time.
  useEffect(() => {
    // Setting goals initially
    getGoalsFromDB().then((goals) => {
      setGoals(goals);
    });

    // Setting Template initially
    getGoalTemplate().then((goalTemplate) => {
      setTemplate(goalTemplate);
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
    updateGoalInDB(foundGoal);
  }

  function getTasks(goalId) {
    if (!goalId) return;
    const tasks = goals.find((goal) => goal.id === goalId)?.tasks;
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
    updateGoalInDB(findGoal);
  }

  function deleteTaskHandler(goalId, taskId) {
    // Deleting tasks from the actual goal.
    if (!goalId || !taskId) {
      console.log("Empty goal or task Id");
      return;
    }
    console.log("deleteTaskHandler");

    const goalIndex = goals.findIndex((goal) => goal.id === goalId);
    const extractedGoal = goals[goalIndex];
    extractedGoal.tasks = extractedGoal.tasks?.filter(
      (task) => task.id !== taskId
    );
    updateGoalInDB(extractedGoal);
    setGoals((prevGoals) => {
      const updatedGoals = [...prevGoals];
      updatedGoals[goalIndex] = extractedGoal;
      return updatedGoals;
    });
  }

  function addGoalTemplate(goal) {
    if (!goal) return;
    setTemplate(goal);
    setGoalTemplate(goal);
  }

  function deleteGoalTemplate() {
    setTemplate({});
    setGoalTemplate({});
  }

  function createGoalFromTemplate() {
    const tasks = template?.tasks.map(task=>{
      const newTask={...task, checked: false}
      return newTask
    })
    
    const newGoal = new Goal(
      getUniqueId(),
      template?.title,
      tasks,
      Date.now()
    );
    addGoalHandler(newGoal);
  }
  const value = {
    goals: goals,
    goalTemplate: template,
    addGoal: addGoalHandler,
    removeGoal: removeGoalHandler,
    updateGoalTasks: updateGoalTasksHandler,
    getTasks: getTasks,
    checkTaskItemHandler: checkTaskItemHandler,
    deleteTaskHandler: deleteTaskHandler,
    addGoalTemplate: addGoalTemplate,
    deleteGoalTemplate: deleteGoalTemplate,
    createGoalFromTemplate: createGoalFromTemplate,
  };
  return <GoalContext.Provider value={value}>{children}</GoalContext.Provider>;
};
