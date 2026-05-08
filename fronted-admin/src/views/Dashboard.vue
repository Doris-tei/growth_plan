<template>
  <el-container class="layout-container">
    <!-- 左侧侧边栏 -->
    <el-aside width="200px" class="sidebar">
      <div class="logo">AI 成长规划后台</div>
      <el-menu
        :default-active="activeMenu"
        class="el-menu-vertical"
        background-color="#ffffff"
        text-color="#4b5563"
        active-text-color="#4f46e5"
        @select="handleSelect"
      >
        <el-menu-item index="users">
          <span>用户数据管理</span>
        </el-menu-item>
        <el-menu-item index="reports">
          <span>分析报告管理</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 右侧内容区 -->
    <el-container>
      <el-header class="header">
        <h3>后台数据管理中心</h3>
      </el-header>

      <el-main class="main-content">
        <!-- 这里的 component 会根据左侧点击的菜单，动态切换显示的页面 -->
        <component :is="currentComponent" :user-data="contextUser" @view-goals="handleViewGoals" @back-to-users="handleBackToUsers" />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, computed, shallowRef } from 'vue'
import UserManagement from './UserManagement.vue'
import GoalManagement from './GoalManagement.vue'
import ReportManagement from './ReportManagement.vue'

const activeMenu = ref('users')
const contextUser = ref(null) // 用于在页面间传递用户上下文

// 菜单标识符与对应组件的映射
// 使用 shallowRef 避免不必要的深度响应
const components = shallowRef({
  users: UserManagement,
  goals: GoalManagement, // 仍然需要在这里注册，以便动态切换
  reports: ReportManagement
})

const currentComponent = computed(() => components.value[activeMenu.value])

const handleSelect = (key) => {
  activeMenu.value = key
  contextUser.value = null // 通过菜单切换时，清空上下文
}

const handleViewGoals = (user) => {
  contextUser.value = user
  activeMenu.value = 'goals' // 切换到目标管理组件
}

const handleBackToUsers = () => {
  activeMenu.value = 'users'
  contextUser.value = null
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
}
.sidebar {
  background-color: #ffffff;
  border-right: 1px solid var(--border-color);
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.02);
  z-index: 10;
}
.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  color: var(--primary-color);
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 0.5px;
  border-bottom: 1px solid var(--border-color);
}
.el-menu-vertical {
  border-right: none;
  padding: 10px 0;
}
.header {
  background-color: #ffffff;
  color: var(--text-main);
  line-height: 60px;
  border-bottom: 1px solid var(--border-color);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  display: flex;
  align-items: center;
  z-index: 9;
}
.main-content {
  background-color: var(--bg-color);
  padding: 24px;
}
</style>