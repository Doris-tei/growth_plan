const db = require('../config/db');

class GoalModel {
  // ===== 成长目标 (growth_goal) 模块 =====
  
  // 插入新目标
  static async createGoal(goalData) {
    const { id, user_id, goal_type, title, deadline, status, description } = goalData;
    const sql = `
      INSERT INTO growth_goal (id, user_id, goal_type, title, deadline, status, description, create_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
    `;
    // 注意：MySQL 的 JSON 字段需要传字符串化后的数据
    const [result] = await db.execute(sql, [id, user_id, goal_type, title, deadline, status, JSON.stringify(description)]);
    return result;
  }

  // 根据用户ID获取目标列表
  static async getGoalsByUserId(userId) {
    const sql = `SELECT * FROM growth_goal WHERE user_id = ? ORDER BY create_at DESC`;
    const [rows] = await db.execute(sql, [userId]);
    return rows;
  }

  // ===== 任务规划 (plan_task) 模块 =====
  
  // 插入新任务
  static async createTask(taskData) {
    const { id, goal_id, task_name, status, duration } = taskData;
    const sql = `
      INSERT INTO plan_task (id, goal_id, task_name, status, duration)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [id, goal_id, task_name, status, duration]);
    return result;
  }

  // 获取某个目标下的所有任务
  static async getTasksByGoalId(goalId) {
    const sql = `SELECT * FROM plan_task WHERE goal_id = ?`;
    const [rows] = await db.execute(sql, [goalId]);
    return rows;
  }

  // 更新任务状态（供前端看板拖拽使用）
  static async updateTaskStatus(taskId, status, durationFact = null) {
    const sql = `UPDATE plan_task SET status = ?, duration_fact = IFNULL(?, duration_fact) WHERE id = ?`;
    const [result] = await db.execute(sql, [status, durationFact, taskId]);
    return result;
  }
}

module.exports = GoalModel;