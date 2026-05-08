const UserModel = require('../models/user.model');

class UserService {
  // 获取用户信息的业务逻辑
  static async getUserInfo(account) {
    const user = await UserModel.findByAccount(account);
    
    if (!user) {
      throw new Error('未找到该用户');
    }

    // 抹除敏感信息，不将密码返回给前端
    delete user.password;
    return user;
  }

  // 获取所有用户列表
  static async getAllUsers() {
    return await UserModel.findAll();
  }

  // 处理新增用户写入数据库的逻辑
  static async createUser(userData) {
    try {
      // 调用模型层来创建用户
      // 注意：一个完整的项目在这里应该先对密码(userData.password)进行哈希加密
      return await UserModel.create(userData);
    } catch (error) {
      // 专门把数据库报错的真实原因打印在终端里，方便排查
      console.error('❌ 数据库插入失败，具体原因:', error.message);
      throw error;
    }
  }

  // 更新用户
  static async updateUser(id, userData) {
    return await UserModel.update(id, userData);
  }
  
  // 删除用户
  static async deleteUser(id) {
    return await UserModel.deleteById(id);
  }
}

module.exports = UserService;