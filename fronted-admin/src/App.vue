<template>
  <Dashboard />
</template>

<script setup>
import Dashboard from './views/Dashboard.vue'
</script>

<style>
:root {
  --bg-color: #f4f6f8; /* 现代化柔和背景色 */
  --surface-color: #ffffff;
  --primary-color: #4f46e5; /* 现代感靛蓝色 */
  --text-main: #111827; /* 加深主文本，提升对比度 */
  --text-muted: #6b7280;
  --border-radius: 16px;
  --border-radius-sm: 8px;
  --shadow-light: 0 4px 20px rgba(0, 0, 0, 0.03);
  --shadow-hover: 0 10px 25px rgba(0, 0, 0, 0.08);
  --border-color: rgba(0, 0, 0, 0.06);

  /* 覆盖 Element Plus 的原生变量 */
  --el-color-primary: var(--primary-color);
  --el-border-radius-base: 8px;
  --el-border-radius-small: 6px;
  --el-border-radius-round: 20px;
  --el-bg-color-page: var(--bg-color);
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  color: var(--text-main);
  -webkit-font-smoothing: antialiased;
}

/* 全局组件圆角与阴影现代化调整 */
.el-card {
  border-radius: var(--border-radius) !important;
  border: 1px solid var(--border-color) !important;
  box-shadow: var(--shadow-light) !important;
}

.el-dialog {
  border-radius: var(--border-radius) !important;
  overflow: hidden;
}

.el-dialog__header {
  margin-right: 0 !important;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 16px !important;
}

.el-button {
  border-radius: var(--border-radius-sm) !important;
  font-weight: 500 !important;
}

/* 柔化表格 */
.el-table {
  border-radius: var(--border-radius-sm);
  overflow: hidden;
  --el-table-border-color: var(--border-color); /* 让表格内部的垂直实线边框变得更柔和、透明 */
}
.el-table th.el-table__cell {
  background-color: #eef2ff !important; /* 替换为清爽的浅靛蓝/紫蓝色背景 */
  color: var(--primary-color) !important; /* 使用主题色字体 */
  font-weight: 700 !important;
  letter-spacing: 0.5px; /* 增加一点字间距显得更高级 */
  text-align: center !important; /* 让表头文字居中显示 */
  border-bottom: 1px solid var(--border-color) !important; /* 去掉粗线，改用与内部统一的极细柔和边框 */
}
</style>