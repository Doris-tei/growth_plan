import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login
    },
    {
      path: '/register',
      name: 'register',
      component: Register
    },
    {
      path: '/',
      name: 'home',
      component: Home
    }
  ]
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');

  // 定义不需要登录就可访问的页面
  const publicPages = ['/login', '/register'];
  const authRequired = !publicPages.includes(to.path);

  if (authRequired && (!token || !user)) {
    // 如果访问的是需要认证的页面，但本地没有 token 或用户信息，则强制重定向到登录页
    return next('/login');
  }

  if ((to.path === '/login' || to.path === '/register') && token && user) {
    // 如果用户已经登录，还想访问登录或注册页，则直接重定向到主页
    return next('/');
  }

  next();
});

export default router