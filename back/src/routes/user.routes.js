const express = require('express');
const UserController = require('../controllers/user.controller');

const router = express.Router();

// 定义 GET /api/user/info 路由
router.get('/info', UserController.getUser);
// 定义 GET /api/user/list 路由 (后台获取用户列表)
router.get('/list', UserController.getAllUsers);
// 定义 POST /api/users 路由 (新增用户)
router.post('/', UserController.createUser);
// 定义 PUT /api/users/:id 路由 (编辑用户)
router.put('/:id', UserController.updateUser);
// 定义 DELETE /api/users/:id 路由 (删除用户)
router.delete('/:id', UserController.deleteUser);

module.exports = router;