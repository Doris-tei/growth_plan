import express from 'express';
import cors from 'cors';

const app = express();

// 启用 CORS 跨域和 JSON 解析体
app.use(cors());
app.use(express.json());

// 添加根路由，解决直接访问 3000 端口时“无法获取 /”的问题
app.get('/', (req, res) => {
  res.send('<h1>🎉 欢迎来到成长计划后端 API 服务！</h1><p>后端服务运行正常，随时待命！🚀</p>');
});

// 模拟数据库（解决你看到的数据不一致和 404 问题）
const mockUsers = [
  { id: 1, account: 'user1', name: '张同学(用户一)' },
  { id: 2, account: 'user2', name: '李同学(用户二)' }
];

const mockGoals = [
  // 用户 1 的数据
  { id: 101, userId: 1, title: '完成前端Vue3商城项目', deadline: '2024-05-20', progress: 75 },
  { id: 102, userId: 1, title: '英语六级备考', deadline: '2024-06-15', progress: 40 },
  // 用户 2 的数据
  { id: 201, userId: 2, title: '后端Node.js实战', deadline: '2024-07-10', progress: 15 },
  { id: 202, userId: 2, title: '学习 Docker 部署', deadline: '2024-08-01', progress: 0 }
];

// 1. 登录接口
app.post('/api/auth/login', (req, res) => {
  const { account, password } = req.body;
  
  let user = mockUsers.find(u => u.account === account);
  if (!user) {
    // 如果是新账号，动态分配一个 ID
    user = { id: Date.now(), account, name: account };
  }

  res.json({ code: 200, success: true, message: '登录成功', token: 'real_token_' + user.id, user });
});

// 2. 获取目标列表接口
app.get('/api/goals', (req, res) => {
  const userId = parseInt(req.query.userId);
  // 根据前端传来的 userId 过滤出属于该用户的目标
  const userGoals = mockGoals.filter(g => g.userId === userId);
  
  res.json({ code: 200, success: true, data: userGoals });
});

// 3. 获取所有用户列表接口 (修复 404 问题)
app.get('/api/users', (req, res) => {
  res.json({ code: 200, success: true, data: mockUsers });
});

// 4. 获取当前/单个用户信息接口 (修复 404 问题)
app.get('/api/user', (req, res) => {
  // 简单模拟：默认返回第一个用户的信息
  res.json({ code: 200, success: true, data: mockUsers[0] });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 后端服务已启动，正在监听 http://localhost:${PORT}`);
});