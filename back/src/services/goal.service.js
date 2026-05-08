const GoalModel = require('../models/goal.model');

class GoalService {
  // 组装目标数据并保存
  static async createGoal(data) {
    const id = Date.now(); // 简单使用时间戳作为 bigint ID
    const goalData = {
      id,
      user_id: data.user_id,
      goal_type: data.goal_type,
      title: data.title,
      deadline: data.deadline,
      status: data.status || 0, // 默认 0-进行中
      description: data.description || {}
    };
    
    await GoalModel.createGoal(goalData);
    return goalData;
  }

  static async getGoals(userId) {
    return await GoalModel.getGoalsByUserId(userId);
  }

  // 组装任务数据并保存
  static async createTask(data) {
    const id = Date.now();
    const taskData = {
      id,
      goal_id: data.goal_id,
      task_name: data.task_name,
      status: data.status || 0, // 默认 0-待办
      duration: data.duration
    };
    
    await GoalModel.createTask(taskData);
    return taskData;
  }

  static async getTasks(goalId) {
    return await GoalModel.getTasksByGoalId(goalId);
  }

  static async updateTaskStatus(taskId, status, durationFact) {
    return await GoalModel.updateTaskStatus(taskId, status, durationFact);
  }
}

module.exports = GoalService;