<template>
  <div class="login-container">
    <el-card class="login-card">
      <template #header>
        <div class="card-header">
          <span>AI 成长规划后台管理系统</span>
        </div>
      </template>
      <el-form :model="loginForm" :rules="rules" ref="loginFormRef" label-width="80px" class="login-form">
        <el-form-item label="账号" prop="account">
          <el-input v-model="loginForm.account" placeholder="请输入账号" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input type="password" v-model="loginForm.password" placeholder="请输入密码" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" style="width: 100%" @click="submitForm">登录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import axios from 'axios'
import { useRouter } from 'vue-router' // Assuming vue-router is used for navigation

const router = useRouter()
const loginFormRef = ref(null)

const loginForm = reactive({
  account: '',
  password: ''
})

const rules = reactive({
  account: [
    { required: true, message: '请输入账号', trigger: 'blur' },
    { min: 3, max: 50, message: '账号长度在 3 到 50 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ]
})

const submitForm = async () => {
  if (!loginFormRef.value) return
  await loginFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        // Replace with your actual backend login endpoint
        const response = await axios.post('http://localhost:3000/api/auth/login', loginForm)
        if (response.data.success) {
          ElMessage.success('登录成功！')
          // Store token or user info if necessary
          // Example: localStorage.setItem('token', response.data.token)
          router.push('/dashboard') // Navigate to dashboard or home page
        } else {
          ElMessage.error(response.data.message || '登录失败，请检查账号和密码')
        }
      } catch (error) {
        ElMessage.error('登录请求失败，请稍后重试或联系管理员')
        console.error('Login error:', error)
      }
    } else {
      ElMessage.warning('请填写正确的账号和密码')
      return false
    }
  })
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: var(--bg-color); /* Assuming --bg-color is defined in your main CSS */
}

.login-card {
  width: 400px;
  max-width: 90%;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.card-header {
  font-weight: bold;
  font-size: 20px;
  text-align: center;
  color: var(--primary-color); /* Assuming --primary-color is defined */
}

.login-form {
  padding: 20px 0;
}
</style>