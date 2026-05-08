<template>
  <div class="login-container">
    <div class="login-card">
      <h2>登录成长规划系统</h2>
      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <label for="username">账号</label>
          <input 
            type="text" 
            id="username" 
            v-model="loginForm.username" 
            placeholder="请输入账号或邮箱" 
            required 
          />
        </div>
        
        <div class="input-group">
          <label for="password">密码</label>
          <input 
            type="password" 
            id="password" 
            v-model="loginForm.password" 
            placeholder="请输入密码" 
            required 
          />
        </div>
        
        <div class="actions">
          <button type="submit" :disabled="loading">
            {{ loading ? '正在登录...' : '登 录' }}
          </button>
        </div>
        
        <div class="extra-links">
          <span>还没有账号？<router-link to="/register">立即注册</router-link></span>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';

const router = useRouter();
const userStore = useUserStore();
const loading = ref(false);

const loginForm = reactive({
  username: '',
  password: ''
});

const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password) {
    alert('请填写完整的账号和密码');
    return;
  }

  loading.value = true;
  try {
    // 调用 store action 来处理所有登录逻辑（API、模拟、状态存储）
    await userStore.login(loginForm);

    alert('登录成功！');
    // 登录成功后跳转到主页或数据分析面板
    router.push('/');
  } catch (error) {
    // 如果 store 的 login action 抛出错误（例如真实API明确返回失败）
    alert(`登录失败: ${error.message}`);
    console.error(error);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f4f6f9; /* 柔和的背景色，符合青年群体审美 */
}

.login-card {
  width: 100%;
  max-width: 400px;
  padding: 40px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
  box-sizing: border-box;
}

h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-weight: 600;
}

.input-group {
  margin-bottom: 24px;
}

.input-group label {
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-size: 14px;
}

.input-group input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-sizing: border-box;
  font-size: 15px;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.input-group input:focus {
  border-color: #409eff;
  outline: none;
  box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.2);
}

.actions button {
  width: 100%;
  padding: 14px;
  background-color: #409eff;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.actions button:hover:not(:disabled) {
  background-color: #66b1ff;
}

.actions button:disabled {
  background-color: #a0cfff;
  cursor: not-allowed;
}

.extra-links {
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
  color: #666;
}

.extra-links a {
  color: #409eff;
  text-decoration: none;
  margin-left: 4px;
}

.extra-links a:hover {
  text-decoration: underline;
}
</style>