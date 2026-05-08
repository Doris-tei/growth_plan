<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <header class="navbar">
      <div class="logo">
        <h2>🚀 成长规划系统</h2>
      </div>
      <div class="user-info">
        <span class="greeting">你好，{{ userStore.userInfo?.name || '访客' }}</span>
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </div>
    </header>

    <!-- 主体内容区 -->
    <main class="main-content">
      <!-- 核心数据统计卡片 -->
      <section class="stat-cards">
        <div class="card stat-card">
          <div class="stat-title">进行中目标</div>
          <div class="stat-value highlight">{{ stats.activeGoals }} <span class="unit">个</span></div>
        </div>
        <div class="card stat-card">
          <div class="stat-title">本周已完成任务</div>
          <div class="stat-value success">{{ stats.completedTasks }} <span class="unit">个</span></div>
        </div>
        <div class="card stat-card">
          <div class="stat-title">累计专注时长</div>
          <div class="stat-value info">{{ stats.studyHours }} <span class="unit">小时</span></div>
        </div>
      </section>

      <div class="content-grid">
        <!-- 左侧：AI 分析与建议面板 -->
        <section class="card ai-panel">
          <div class="panel-header">
            <h3>🤖 AI 综合分析建议</h3>
            <span class="update-time">刚刚更新</span>
          </div>
          <div class="ai-content">
            <p><strong>学业分析：</strong>根据你近期的任务完成情况，你在“计算机基础”相关目标上表现优异，进度超过了预期 15%。但在“英语六级”的词汇背诵上存在连续两天的任务积压。</p>
            <p><strong>职业建议：</strong>你设定的职业意向是“前端开发工程师”，建议在下周的任务中增加“Vue3 组合式 API”相关的实战项目，并可以开始梳理第一版个人简历。</p>
            <div class="action-buttons">
              <button class="btn-primary">生成详细报告</button>
              <button class="btn-outline">调整近期目标</button>
            </div>
          </div>
        </section>

        <!-- 右侧：待办目标列表 -->
        <section class="card goals-panel">
          <div class="panel-header">
            <h3>📌 待办目标</h3>
            <button class="btn-text">查看全部</button>
          </div>
          <ul class="goal-list" v-if="!loading && pendingGoals.length > 0">
            <li v-for="goal in pendingGoals" :key="goal.id" class="goal-item">
              <div class="goal-info">
                <span class="goal-title">{{ goal.title }}</span>
                <span class="goal-deadline" :class="{ 'urgent': isUrgent(goal.deadline) }">
                  截止: {{ goal.deadline }}
                </span>
              </div>
              <div class="progress-wrapper">
                <div class="progress-bar">
                  <div class="progress" :style="{ width: (goal.progress || 0) + '%' }" :class="getProgressColor(goal.progress || 0)"></div>
                </div>
                <span class="progress-text">{{ goal.progress || 0 }}%</span>
              </div>
            </li>
          </ul>
          <div v-else-if="loading" class="empty-text">正在加载目标数据...</div>
          <div v-else class="empty-text">暂无待办目标，去新建一个吧！</div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useUserStore } from '@/stores/user';
import { getGoals } from '@/api/goal';

const userStore = useUserStore();

// 数据加载状态
const loading = ref(true);

// 顶部统计数据
const stats = reactive({
  activeGoals: 0,
  completedTasks: 0,
  studyHours: 0
});

const pendingGoals = ref([]);

onMounted(async () => {
  // 从 Pinia store 中获取当前登录用户的 ID
  const userId = userStore.userInfo?.id;

  if (!userId) {
    loading.value = false;
    console.error("无法获取用户ID，无法加载主页数据。");
    // 此情况理论上会被路由守卫拦截，作为最后防线
    userStore.logout();
    return;
  }

  loading.value = true;
  try {
    const res = await getGoals(userId);
    if (res && res.data) {
      pendingGoals.value = res.data;
      stats.activeGoals = pendingGoals.value.length;
    }
  } catch (error) {
    console.error('获取主页数据失败', error);
  } finally {
    loading.value = false;
  }
});

// 辅助函数：判断是否快到期（此处为了UI效果简单通过字符串判断，后续替换为时间戳计算）
const isUrgent = (dateStr) => {
  return dateStr.includes('04-10'); 
};

// 辅助函数：根据进度返回不同颜色类名
const getProgressColor = (progress) => {
  if (progress >= 80) return 'bg-success';
  if (progress <= 30) return 'bg-warning';
  return 'bg-primary';
};

// 退出登录逻辑
const handleLogout = () => {
  if (confirm('确定要退出登录吗？')) {
    userStore.logout();
  }
};
</script>

<style scoped>
.home-container { min-height: 100vh; background-color: #f4f6f9; }

/* 顶部导航栏 */
.navbar { display: flex; justify-content: space-between; align-items: center; padding: 0 40px; height: 64px; background-color: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
.logo h2 { margin: 0; font-size: 20px; color: #333; }
.user-info { display: flex; align-items: center; gap: 20px; }
.greeting { font-size: 15px; color: #555; }
.logout-btn { padding: 6px 16px; border: 1px solid #dcdfe6; background: #fff; color: #606266; border-radius: 4px; cursor: pointer; transition: all 0.3s; }
.logout-btn:hover { color: #f56c6c; border-color: #f56c6c; background-color: #fef0f0; }

/* 主体内容区 */
.main-content { max-width: 1200px; margin: 0 auto; padding: 30px 20px; }

/* 卡片通用样式 */
.card { background: #fff; border-radius: 8px; padding: 24px; box-shadow: 0 4px 12px rgba(0,0,0,0.03); margin-bottom: 24px; }
.panel-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #ebeef5; padding-bottom: 12px; }
.panel-header h3 { margin: 0; font-size: 18px; color: #303133; }

/* 统计卡片区 */
.stat-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; margin-bottom: 24px; }
.stat-card { padding: 30px 24px; text-align: center; margin-bottom: 0; }
.stat-title { font-size: 16px; color: #909399; margin-bottom: 12px; }
.stat-value { font-size: 36px; font-weight: 600; }
.stat-value.highlight { color: #409eff; }
.stat-value.success { color: #67c23a; }
.stat-value.info { color: #e6a23c; }
.unit { font-size: 14px; font-weight: normal; color: #909399; }

/* 两列网格布局 */
.content-grid { display: grid; grid-template-columns: 3fr 2fr; gap: 24px; }

/* AI 分析面板 */
.update-time { font-size: 13px; color: #909399; }
.ai-content p { font-size: 15px; color: #606266; line-height: 1.6; margin-bottom: 16px; }
.ai-content strong { color: #303133; }
.action-buttons { display: flex; gap: 16px; margin-top: 24px; }
.btn-primary { padding: 10px 20px; background-color: #409eff; color: #fff; border: none; border-radius: 4px; cursor: pointer; transition: 0.3s; }
.btn-primary:hover { background-color: #66b1ff; }
.btn-outline { padding: 10px 20px; background-color: #fff; color: #409eff; border: 1px solid #409eff; border-radius: 4px; cursor: pointer; transition: 0.3s; }
.btn-outline:hover { background-color: #ecf5ff; }

/* 待办目标面板 */
.btn-text { border: none; background: transparent; color: #409eff; cursor: pointer; font-size: 14px; }
.btn-text:hover { color: #66b1ff; }
.goal-list { list-style: none; padding: 0; margin: 0; }
.goal-item { margin-bottom: 20px; }
.goal-item:last-child { margin-bottom: 0; }
.goal-info { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 15px; color: #303133; }
.goal-deadline { font-size: 13px; color: #909399; }
.goal-deadline.urgent { color: #f56c6c; font-weight: bold; }
.progress-wrapper { display: flex; align-items: center; gap: 12px; }
.progress-bar { flex: 1; height: 8px; background-color: #ebeef5; border-radius: 4px; overflow: hidden; }
.progress { height: 100%; border-radius: 4px; transition: width 0.5s ease; }
.progress-text { font-size: 13px; color: #606266; width: 40px; text-align: right; }

/* 进度条颜色 */
.bg-primary { background-color: #409eff; }
.bg-success { background-color: #67c23a; }
.bg-warning { background-color: #e6a23c; }

/* 空状态/加载中样式 */
.empty-text { text-align: center; color: #909399; padding: 30px 0; font-size: 14px; }

/* 响应式调整 */
@media (max-width: 768px) {
  .content-grid { grid-template-columns: 1fr; }
  .navbar { padding: 0 20px; }
}
</style>