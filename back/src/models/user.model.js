const db = require('../config/db');

class UserModel {
  // 根据账号查询用户
  static async findByAccount(account) {
    const [rows] = await db.execute('SELECT * FROM user WHERE account = ?', [account]);
    return rows[0];
  }

  // 获取所有用户列表 (后台管理使用)
  static async findAll() {
    // 为了安全，不返回密码字段
    const [rows] = await db.execute('SELECT id, avatar, username, account, role, frequency_free, frequency_cost, created_at FROM user ORDER BY created_at DESC');
    return rows;
  }

  // 创建新用户
  static async create(userData) {
    const { avatar, username, account, password, role, frequency_free, frequency_cost } = userData;
    
    const sql = `INSERT INTO user 
      (avatar, username, account, password, role, frequency_free, frequency_cost, created_at) 
      VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`;
      
    // 注意：id 是自增的，不需要我们手动插入
    const [result] = await db.execute(sql, [avatar || null, username, account, password, role, frequency_free, frequency_cost]);
    return result;
  }

  // 更新用户信息
  static async update(id, userData) {
    const { avatar, username, role, frequency_free, frequency_cost } = userData;
    const sql = `UPDATE user SET avatar = ?, username = ?, role = ?, frequency_free = ?, frequency_cost = ? WHERE id = ?`;
    const [result] = await db.execute(sql, [avatar, username, role, frequency_free, frequency_cost, id]);
    return result;
  }

  // 根据ID删除用户
  static async deleteById(id) {
    const sql = 'DELETE FROM user WHERE id = ?';
    const [result] = await db.execute(sql, [id]);
    return result;
  }
}

module.exports = UserModel;