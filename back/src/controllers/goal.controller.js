const GoalService = require('../services/goal.service');

class GoalController {
  // --- 成长目标 ---
  static async createGoal(req, res) {
    try {
      const result = await GoalService.createGoal(req.body);
      res.status(200).json({ success: true, code: 200, message: '目标创建成功', data: result });
    } catch (error) {
      res.status(500).json({ success: false, code: 500, message: error.message });
    }
  }

  static async getGoals(req, res) {
    try {
      const { userId } = req.query; // 从 /api/goals?userId=xxx 获取
      const result = await GoalService.getGoals(userId);
      res.status(200).json({ success: true, code: 200, message: '成功', data: result });
    } catch (error) {
      res.status(500).json({ success: false, code: 500, message: error.message });
    }
  }

  // --- 任务规划 ---
  static async createTask(req, res) {
    try {
      const result = await GoalService.createTask(req.body);
      res.status(200).json({ success: true, code: 200, message: '任务创建成功', data: result });
    } catch (error) {
      res.status(500).json({ success: false, code: 500, message: error.message });
    }
  }

  static async getTasks(req, res) {
    try {
      const { goalId } = req.params; // 从 /api/goals/:goalId/tasks 获取
      const result = await GoalService.getTasks(goalId);
      res.status(200).json({ success: true, code: 200, message: '成功', data: result });
    } catch (error) {
      res.status(500).json({ success: false, code: 500, message: error.message });
    }
  }

  static async updateTaskStatus(req, res) {
    try {
      const { taskId } = req.params;
      const { status, duration_fact } = req.body;
      await GoalService.updateTaskStatus(taskId, status, duration_fact);
      res.status(200).json({ success: true, code: 200, message: '任务状态更新成功' });
    } catch (error) {
      res.status(500).json({ success: false, code: 500, message: error.message });
    }
  }
}

module.exports = GoalController;