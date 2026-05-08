import request from './request';

/**
 * 获取用户目标列表
 * @param {Number|String} userId - 用户 ID
 */
export const getGoals = (userId) => {
  return request.get('/goals', { params: { userId } });
};

/**
 * 获取目标下的阶段性任务列表
 */
export const getTasks = (goalId) => {
  return request.get('/tasks', { params: { goalId } });
};