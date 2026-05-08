import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import router from '@/router';
import { loginApi } from '@/api/user';

export const useUserStore = defineStore('user', () => {
  // --- State ---
  const token = ref(localStorage.getItem('token') || null);
  const userInfo = ref(JSON.parse(localStorage.getItem('user')) || null);

  // --- Getters ---
  const isLoggedIn = computed(() => !!token.value && !!userInfo.value);

  // --- Actions ---
  function setToken(newToken) {
    token.value = newToken;
    if (newToken) {
      localStorage.setItem('token', newToken);
    } else {
      localStorage.removeItem('token');
    }
  }

  function setUserInfo(newUserInfo) {
    userInfo.value = newUserInfo;
    if (newUserInfo) {
      localStorage.setItem('user', JSON.stringify(newUserInfo));
    } else {
      localStorage.removeItem('user');
    }
  }

  async function login(credentials) {
    try {
      // 1. 尝试调用真实的后端登录接口
      const res = await loginApi({ account: credentials.username, password: credentials.password });
      if (res && (res.success || res.code === 200)) {
        const apiToken = res.token || res.data?.token;
        const apiUser = res.user || res.data?.user;
        setToken(apiToken);
        setUserInfo(apiUser);
        return; // 登录成功
      }
      throw new Error(res.message || '登录失败');
    } catch (apiError) {
      console.warn('真实登录接口未通或失败，切换为本地动态模拟:', apiError.message);
      // 2. 如果接口不通，回退到之前的模拟逻辑
      await new Promise(resolve => setTimeout(resolve, 800));
      const mockToken = 'mock_token_123';
      const mockId = (credentials.username === 'user2' || credentials.username.includes('2')) ? 2 : 1;
      const mockUser = { id: mockId, name: credentials.username };
      
      setToken(mockToken);
      setUserInfo(mockUser);
    }
  }

  function logout() {
    setToken(null);
    setUserInfo(null);
    router.push('/login');
  }

  return { token, userInfo, isLoggedIn, login, logout };
});