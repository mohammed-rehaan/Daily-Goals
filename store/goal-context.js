import { createContext, useState } from "react";

export const GoalContext = createContext({
  goals: [],
  addGoal: () => {},
  removeGoal: () => {},
  updateGoalTasks: () => {},
  getTasks: () => {},
  checkTaskItemHandler: () => {},
  deleteTaskHandler: () => {},
});

export default GoalContextProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);

  function addGoalHandler(goal) {
    setGoals((prevGoals) => [...prevGoals, goal]);
    console.log("addGoalHandler");
  }

  function removeGoalHandler(goalId) {
    if (!goalId) return;
    setGoals((prevGoals) => prevGoals.filter((goal) => goal.id !== goalId));
    console.log("removeGoalHandler");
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
    console.log("checkTaskItemHandler");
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
    setGoals((prevGoals) => {
      const updatedGoals = [...prevGoals];
      updatedGoals[goalIndex] = extractedGoal;
      return updatedGoals;
    });
  }

  const value = {
    goals: goals,
    addGoal: addGoalHandler,
    removeGoal: removeGoalHandler,
    updateGoalTasks: updateGoalTasksHandler,
    getTasks: getTasks,
    checkTaskItemHandler: checkTaskItemHandler,
    deleteTaskHandler: deleteTaskHandler,
  };
  return <GoalContext.Provider value={value}>{children}</GoalContext.Provider>;
};
