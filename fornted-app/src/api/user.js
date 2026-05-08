import request from './request';

/**
 * 用户登录接口
 */
export const loginApi = (data) => {
  return request.post('/auth/login', data);
};