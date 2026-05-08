<template>
  <div class="register-container">
    <div class="register-card">
      <h2>注册成长规划系统</h2>
      <form @submit.prevent="handleRegister">
        <div class="input-group">
          <label for="username">账号/邮箱</label>
          <input 
            type="text" 
            id="username" 
            v-model="registerForm.username" 
            placeholder="请输入账号或邮箱" 
            required 
          />
        </div>
        
        <div class="input-group">
          <label for="password">密码</label>
          <input 
            type="password" 
            id="password" 
            v-model="registerForm.password" 
            placeholder="请输入密码" 
            required 
          />
        </div>

        <div class="input-group">
          <label for="confirmPassword">确认密码</label>
          <input 
            type="password" 
            id="confirmPassword" 
            v-model="registerForm.confirmPassword" 
            placeholder="请再次输入密码" 
            required 
          />
        </div>
        
        <div class="actions">
          <button type="submit" :disabled="loading">
            {{ loading ? '正在注册...' : '注 册' }}
          </button>
        </div>
        
        <div class="extra-links">
          <span>已有账号？<router-link to="/login">立即登录</router-link></span>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const loading = ref(false);

const registerForm = reactive({
  username: '',
  password: '',
  confirmPassword: ''
});

const handleRegister = async () => {
  if (!registerForm.username || !registerForm.password || !registerForm.confirmPassword) {
    alert('请填写完整的信息');
    return;
  }

  if (registerForm.password !== registerForm.confirmPassword) {
    alert('两次输入的密码不一致！');
    return;
  }

  loading.value = true;
  try {
    // TODO: 预留了调用后端注册接口的位置
    // await registerApi(registerForm);
    
    // 模拟接口网络请求延迟
    await new Promise(resolve => setTimeout(resolve, 800));

    alert('注册成功！请登录');
    // 注册成功后跳转到登录页
    router.push('/login');
  } catch (error) {
    alert('注册失败，请稍后重试');
    console.error(error);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
/* 样式与登录页保持一致，复用视觉规范 */
.register-container { display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #f4f6f9; }
.register-card { width: 100%; max-width: 400px; padding: 40px; background: #ffffff; border-radius: 12px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05); box-sizing: border-box; }
h2 { text-align: center; margin-bottom: 30px; color: #333; font-weight: 600; }
.input-group { margin-bottom: 24px; }
.input-group label { display: block; margin-bottom: 8px; color: #555; font-size: 14px; }
.input-group input { width: 100%; padding: 12px 16px; border: 1px solid #e0e0e0; border-radius: 8px; box-sizing: border-box; font-size: 15px; transition: border-color 0.3s, box-shadow 0.3s; }
.input-group input:focus { border-color: #409eff; outline: none; box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.2); }
.actions button { width: 100%; padding: 14px; background-color: #409eff; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 500; cursor: pointer; transition: background-color 0.3s; }
.actions button:hover:not(:disabled) { background-color: #66b1ff; }
.actions button:disabled { background-color: #a0cfff; cursor: not-allowed; }
.extra-links { margin-top: 20px; text-align: center; font-size: 14px; color: #666; }
.extra-links a { color: #409eff; text-decoration: none; margin-left: 4px; }
.extra-links a:hover { text-decoration: underline; }
</style>