const UserService = require('../services/user.service');

class UserController {
  // 处理获取用户详情的请求
  static async getUser(req, res) {
    try {
      // 从 GET 请求参数中获取 account
      const { account } = req.query;
      
      // 调用服务层
      const userData = await UserService.getUserInfo(account);
      res.status(200).json({ code: 200, message: '成功', data: userData });
    } catch (error) {
      res.status(400).json({ code: 400, message: error.message });
    }
  }

  // 处理获取全部用户的请求
  static async getAllUsers(req, res) {
    try {
      const users = await UserService.getAllUsers();
      res.status(200).json({ success: true, code: 200, message: '成功', data: users });
    } catch (error) {
      res.status(500).json({ success: false, code: 500, message: error.message });
    }
  }

  // 处理新增用户的请求
  static async createUser(req, res) {
    try {
      const userData = req.body;
      console.log('✅ 接收到前端新增用户请求，数据:', userData);
      
      // 调用 UserService 将数据写入 MySQL 数据库
      await UserService.createUser(userData);
      
      res.status(200).json({ success: true, code: 200, message: '新增成功', data: userData });
    } catch (error) {
      res.status(500).json({ success: false, code: 500, message: error.message });
    }
  }

  // 处理编辑用户的请求
  static async updateUser(req, res) {
    try {
      const { id } = req.params;
      const userData = req.body;
      console.log(`✅ 接收到前端更新用户(ID: ${id})请求，数据:`, userData);
      await UserService.updateUser(id, userData);
      res.status(200).json({ success: true, code: 200, message: '更新成功' });
    } catch (error) {
      res.status(500).json({ success: false, code: 500, message: error.message });
    }
  }

  // 处理删除用户的请求
  static async deleteUser(req, res) {
    try {
      const { id } = req.params;
      console.log(`✅ 接收到前端删除用户(ID: ${id})请求`);
      await UserService.deleteUser(id);
      res.status(200).json({ success: true, code: 200, message: '删除成功' });
    } catch (error) {
      res.status(500).json({ success: false, code: 500, message: error.message });
    }
  }
}

module.exports = UserController;