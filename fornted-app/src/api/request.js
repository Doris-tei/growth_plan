import axios from 'axios';

// 创建 Axios 实例
const request = axios.create({
  // 假设后端运行在 3000 端口，后续可以在 .env 文件中配置 VITE_APP_BASE_API
  baseURL: 'http://localhost:3000/api', 
  timeout: 10000, // 请求超时时间
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 每次发送请求之前，如果本地有 Token，就带在请求头里（用于后端 JWT 鉴权）
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 直接返回后端的数据主体部分（根据你们后端的实际返回结构可作调整）
    return response.data;
  },
  (error) => {
    console.error('网络请求发生错误:', error);
    return Promise.reject(error);
  }
);

export default request;