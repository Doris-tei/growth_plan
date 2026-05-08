const express = require('express');
const GoalController = require('../controllers/goal.controller');

const router = express.Router();

// --- 目标 (Goals) API ---
router.post('/', GoalController.createGoal);             // 新增目标
router.get('/', GoalController.getGoals);                // 获取某人的全部目标

// --- 任务 (Tasks) API ---
// 由于任务是从属于目标的，所以有些采用 restful 风格如 /:goalId/tasks
router.post('/tasks', GoalController.createTask);        // 新增任务
router.get('/:goalId/tasks', GoalController.getTasks);   // 获取特定目标下的所有任务

// 用于前端拖拽看板：更新任务所处的状态（待办/进行中/已完成）
router.put('/tasks/:taskId/status', GoalController.updateTaskStatus);

module.exports = router;