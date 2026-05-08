const mysql = require('mysql2/promise');

// 创建 MySQL 数据库连接池
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '123456', // 记得替换为你的实际数据库密码
  database: 'growthplan',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 测试数据库连接
pool.getConnection()
  .then(connection => {
    console.log('✅ 数据库 (growthplan) 连接成功！');
    connection.release(); // 测试成功后释放连接回连接池
  })
  .catch(err => {
    console.error('❌ 数据库连接失败，请检查配置:', err.message);
  });

module.exports = pool;