<template>
  <div class="goal-management-container">
    <div class="page-header">
      <el-page-header @back="goBack">
        <template #content>
          <span class="text-large font-600 mr-3"> 成长目标管理 </span>
          <el-tag v-if="props.userData" type="info" style="margin-left: 10px;">
            用户: {{ props.userData.username }} (ID: {{ props.userData.id }})
          </el-tag>
        </template>
      </el-page-header>
    </div>

    <div class="goal-layout">
      <!-- 左侧：目标列表 -->
      <el-card class="box-card goal-list-card">
        <div class="header-action">
          <span class="title">目标列表</span>
          <el-button type="primary" @click="openGoalDialog">新增目标</el-button>
        </div>

        <!-- 分类筛选区域 -->
        <div class="filter-section">
          <div class="filter-row">
            <span class="filter-label">类型:</span>
            <el-radio-group v-model="filterType" size="small">
              <el-radio-button label="">全部</el-radio-button>
              <el-radio-button v-for="type in goalTypes" :key="type" :label="type">{{ type }}</el-radio-button>
            </el-radio-group>
          </div>
          <div class="filter-row">
            <span class="filter-label">状态:</span>
            <el-radio-group v-model="filterDeadline" size="small">
              <el-radio-button label="">全部</el-radio-button>
              <el-radio-button label="未截止">未截止</el-radio-button>
              <el-radio-button label="即将截止">即将截止</el-radio-button>
              <el-radio-button label="已截止">已截止</el-radio-button>
            </el-radio-group>
          </div>
        </div>

        <el-table :data="filteredGoals" style="width: 100%" border v-loading="loadingGoals" highlight-current-row @row-click="handleSelectGoal">
          <el-table-column prop="title" label="目标标题" min-width="120" :resizable="false" />
          <el-table-column prop="goal_type" label="类型" width="80" :resizable="false">
            <template #default="{ row }">
              <el-tag :type="row.goal_type === '职业' ? 'success' : ''">{{ row.goal_type }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="deadline" label="截止日期" width="110" :resizable="false">
            <template #default="{ row }">
              {{ formatDate(row.deadline) }}
            </template>
          </el-table-column>
        </el-table>
      </el-card>

      <!-- 右侧：任务看板 -->
      <el-card class="box-card kanban-container-card">
        <div v-if="selectedGoal">
          <div class="header-action">
            <div class="title">
              看板: {{ selectedGoal.title }} 
              <el-tag size="small" style="margin-left: 10px;">ID: {{ selectedGoal.id }}</el-tag>
            </div>
            <el-button type="success" @click="openTaskDialog">新增拆解任务</el-button>
          </div>

          <!-- 看板主体 -->
          <div class="kanban-board">
            <!-- 待办列 (status = 0) -->
            <div class="kanban-col" @dragover.prevent @drop="onDrop($event, 0)">
              <div class="col-header todo">待办 ({{ tasks.todo.length }})</div>
              <div class="task-list">
                <div 
                  v-for="task in tasks.todo" 
                  :key="task.id" 
                  class="task-card"
                  draggable="true"
                  @dragstart="onDragStart($event, task)"
                  @click="openEditTaskDialog(task)"
                >
                  <div class="task-title">{{ task.task_name }}</div>
                  <div class="task-duration">预估: {{ task.duration }}</div>
                </div>
              </div>
            </div>

            <!-- 进行中列 (status = 1) -->
            <div class="kanban-col" @dragover.prevent @drop="onDrop($event, 1)">
              <div class="col-header doing">进行中 ({{ tasks.doing.length }})</div>
              <div class="task-list">
                <div 
                  v-for="task in tasks.doing" 
                  :key="task.id" 
                  class="task-card doing-card"
                  draggable="true"
                  @dragstart="onDragStart($event, task)"
                  @click="openEditTaskDialog(task)"
                >
                  <div class="task-title">{{ task.task_name }}</div>
                  <div class="task-duration">预估: {{ task.duration }}</div>
                </div>
              </div>
            </div>

            <!-- 已完成列 (status = 2) -->
            <div class="kanban-col" @dragover.prevent @drop="onDrop($event, 2)">
              <div class="col-header done">已完成 ({{ tasks.done.length }})</div>
              <div class="task-list">
                <div 
                  v-for="task in tasks.done" 
                  :key="task.id" 
                  class="task-card done-card"
                  draggable="true"
                  @dragstart="onDragStart($event, task)"
                  @click="openEditTaskDialog(task)"
                >
                  <div class="task-title">{{ task.task_name }}</div>
                  <div class="task-duration">实际耗时: {{ task.duration_fact || task.duration }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="kanban-placeholder">
          <el-empty description="请从左侧选择一个目标以查看其任务看板" />
        </div>
      </el-card>
    </div>

    <!-- 新增目标弹窗 -->
    <el-dialog title="新增成长目标" v-model="goalDialogVisible" width="500px">
      <el-form :model="goalForm" label-width="100px">
        <el-form-item label="所属用户">
          <el-input :model-value="props.userData?.username" disabled />
        </el-form-item>
        <el-form-item label="目标标题">
          <el-input v-model="goalForm.title" placeholder="如：考取PMP证书" />
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="goalForm.goal_type" style="width: 100%">
            <el-option label="职业" value="职业" />
            <el-option label="学业" value="学业" />
          </el-select>
        </el-form-item>
        <el-form-item label="截止日期">
          <el-date-picker v-model="goalForm.deadline" type="date" value-format="YYYY-MM-DD" style="width: 100%" />
        </el-form-item>
        <el-form-item label="目标要求">
          <el-input v-model="goalForm.detail" type="textarea" placeholder="描述具体要求" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="goalDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitGoal">确定</el-button>
      </template>
    </el-dialog>

    <!-- 新增/编辑任务弹窗 -->
    <el-dialog :title="taskDialogType === 'add' ? '新增拆解任务' : '编辑拆解任务'" v-model="taskDialogVisible" width="400px">
      <el-form :model="taskForm" label-width="80px">
        <el-form-item label="任务名称">
          <el-input v-model="taskForm.task_name" />
        </el-form-item>
        <el-form-item label="预估用时">
          <el-input v-model="taskForm.duration" placeholder="如：3天" />
        </el-form-item>
        <el-form-item label="实际耗时" v-if="taskForm.status === 2">
          <el-input v-model="taskForm.duration_fact" placeholder="如：3.5天" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="taskDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitTask">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { ElMessage } from 'element-plus'
import axios from 'axios'

const props = defineProps({
  userData: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['back-to-users'])

const goBack = () => {
  emit('back-to-users')
}

const usersList = ref([]) // To store fetched users for dropdown

// --- 目标管理逻辑 ---
const goals = ref([])
const loadingGoals = ref(false)
const goalDialogVisible = ref(false)
const goalForm = ref({ user_id: null, title: '', goal_type: '职业', deadline: '', detail: '' })

// --- 筛选与分类逻辑 ---
const filterType = ref('')
const filterDeadline = ref('')

// 动态获取当前所有出现过的任务类型
const goalTypes = computed(() => {
  const types = new Set(goals.value.map(g => g.goal_type).filter(Boolean))
  return Array.from(types)
})

// 计算过滤后的目标列表
const filteredGoals = computed(() => {
  return goals.value.filter(goal => {
    // 1. 过滤：任务类型
    if (filterType.value && goal.goal_type !== filterType.value) return false
    
    // 2. 过滤：截止状态
    if (filterDeadline.value) {
      let status = '未截止'
      if (goal.deadline) {
        const today = new Date()
        today.setHours(0, 0, 0, 0) // 将当前时间设置为今天的 0 点
        const deadlineDate = new Date(goal.deadline)
        deadlineDate.setHours(0, 0, 0, 0)
        
        // 计算相差天数（Math.round 兼容跨越夏令时等情况）
        const diffDays = Math.round((deadlineDate.getTime() - today.getTime()) / (1000 * 3600 * 24))
        
        if (diffDays < 0) status = '已截止'
        else if (diffDays >= 0 && diffDays <= 3) status = '即将截止'
        else status = '未截止'
      }
      if (status !== filterDeadline.value) return false
    }
    
    return true
  })
})

const fetchGoals = async () => {
  if (!props.userData?.id) {
    goals.value = []
    return
  }
  loadingGoals.value = true
  try {
    const res = await axios.get(`http://localhost:3000/api/goals?userId=${props.userData.id}`)
    if (res.data.success) goals.value = res.data.data
  } catch (err) {
    ElMessage.error('拉取目标失败')
  } finally {
    loadingGoals.value = false
  }
}

const openGoalDialog = () => {
  if (!props.userData?.id) {
    return ElMessage.error('无有效的用户信息，无法新增目标')
  }
  goalForm.value = { 
    // user_id 将从 props 中获取
    user_id: props.userData.id,
    title: '', 
    goal_type: '职业', 
    deadline: '', 
    detail: '' 
  }
  goalDialogVisible.value = true
}

const submitGoal = async () => {
  try {
    // 增加基本验证
    if (!goalForm.value.title.trim()) {
      ElMessage.warning('请输入目标标题')
      return
    }

    const payload = {
      ...goalForm.value,
      status: 0,
      description: { detail: goalForm.value.detail } // 包装为 JSON
    }
    await axios.post('http://localhost:3000/api/goals', payload)
    ElMessage.success('目标创建成功')
    goalDialogVisible.value = false
    fetchGoals()
  } catch (err) {
    ElMessage.error('目标创建失败')
  }
}

// --- 任务看板逻辑 ---
const selectedGoal = ref(null)
const tasks = ref({ todo: [], doing: [], done: [] })
const taskDialogVisible = ref(false)
const taskDialogType = ref('add') // 区分新增(add)还是编辑(edit)
const taskForm = ref({ id: null, task_name: '', duration: '', duration_fact: '', status: 0 })

const handleSelectGoal = (goal) => {
  selectedGoal.value = goal
  fetchTasks(goal.id)
}

const fetchTasks = async (goalId) => {
  try {
    const res = await axios.get(`http://localhost:3000/api/goals/${goalId}/tasks`)
    if (res.data.success) {
      const allTasks = res.data.data
      // 按状态归类 (0:待办, 1:进行中, 2:已完成)
      tasks.value = {
        todo: allTasks.filter(t => t.status === 0),
        doing: allTasks.filter(t => t.status === 1),
        done: allTasks.filter(t => t.status === 2)
      }
    }
  } catch (err) {
    ElMessage.error('拉取任务失败')
  }
}

const openTaskDialog = () => {
  taskDialogType.value = 'add'
  taskForm.value = { id: null, task_name: '', duration: '', duration_fact: '', status: 0 }
  taskDialogVisible.value = true
}

const openEditTaskDialog = (task) => {
  taskDialogType.value = 'edit'
  taskForm.value = { ...task } // 填充已有数据
  taskDialogVisible.value = true
}

const submitTask = async () => {
  try {
    if (taskDialogType.value === 'add') {
      const payload = {
        goal_id: selectedGoal.value.id,
        ...taskForm.value,
        status: 0
      }
      await axios.post('http://localhost:3000/api/goals/tasks', payload)
      ElMessage.success('任务添加成功')
    } else {
      const payload = { ...taskForm.value }
      await axios.put(`http://localhost:3000/api/goals/tasks/${taskForm.value.id}`, payload)
      ElMessage.success('任务更新成功')
    }
    taskDialogVisible.value = false
    fetchTasks(selectedGoal.value.id)
  } catch (err) {
    ElMessage.error(taskDialogType.value === 'add' ? '任务添加失败' : '任务更新失败')
  }
}

// --- 原生拖拽逻辑 ---
const onDragStart = (event, task) => {
  event.dataTransfer.setData('taskId', task.id)
}

const onDrop = async (event, newStatus) => {
  const taskId = event.dataTransfer.getData('taskId')
  if (!taskId) return

  try {
    // 调用后端接口更新状态
    await axios.put(`http://localhost:3000/api/goals/tasks/${taskId}/status`, {
      status: newStatus,
      duration_fact: newStatus === 2 ? '实际耗时未知' : null // 如果拖到完成，可传入实际耗时
    })
    ElMessage.success('任务状态已更新')
    // 刷新看板
    fetchTasks(selectedGoal.value.id)
  } catch (err) {
    ElMessage.error('状态更新失败')
  }
}

// 辅助工具：格式化日期
const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

watch(() => props.userData, (newUserData) => {
  if (newUserData && newUserData.id) {
    fetchGoals()
    selectedGoal.value = null // 切换用户时，清空当前选择的目标和任务
    tasks.value = { todo: [], doing: [], done: [] }
  } else {
    // 如果没有用户信息，清空所有数据
    goals.value = []
    selectedGoal.value = null
    tasks.value = { todo: [], doing: [], done: [] }
  }
}, { immediate: true, deep: true })

onMounted(() => {
  // onMounted is now less important because of the immediate watch,
  // but it's good practice to keep it for any one-time setup.
  // The initial fetch is handled by the watcher.
})
</script>

<style scoped>
.page-header {
  background-color: #fff;
  padding: 20px 24px;
  border-radius: var(--border-radius);
  margin-bottom: 24px;
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-light);
}
.goal-layout {
  display: flex;
  gap: 20px;
}
.goal-list-card {
  flex: 1;
  min-width: 400px;
  min-height: 600px;
}
.kanban-container-card {
  flex: 2;
  min-height: 600px;
}
.kanban-placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  min-height: 400px;
}
.header-action { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.title { font-weight: bold; font-size: 18px; }

/* 筛选区样式 */
.filter-section {
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #f9fafb;
  padding: 16px 20px;
  border-radius: 12px;
  border: 1px solid var(--border-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.01);
}
.filter-row { display: flex; align-items: center; gap: 16px; }
.filter-label {
  font-size: 14px; color: var(--text-main); font-weight: 600; min-width: 40px;
}

/* 将原本连在一起的 Radio Button 拆分为独立的胶囊按钮 */
.filter-section :deep(.el-radio-group) {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.filter-section :deep(.el-radio-button__inner) {
  border: 1px solid var(--border-color) !important;
  border-radius: 20px !important; /* 强制所有按钮变成独立的圆角 */
  padding: 6px 18px;
  box-shadow: none !important; /* 取消 Element Plus 原生相连时重叠的边框阴影 */
  background-color: #ffffff;
  color: var(--text-muted);
  font-weight: 500;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.filter-section :deep(.el-radio-button__inner:hover) {
  color: var(--primary-color);
  border-color: rgba(79, 70, 229, 0.3) !important;
}
.filter-section :deep(.el-radio-button.is-active .el-radio-button__inner) {
  background-color: var(--primary-color) !important;
  border-color: var(--primary-color) !important;
  color: #ffffff !important;
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.25) !important; /* 增加一点悬浮的质感 */
  transform: translateY(-1px);
}

/* 看板布局 */
.kanban-board { display: flex; gap: 24px; min-height: 400px; }
.kanban-col { flex: 1; background-color: #f3f4f6; border-radius: 16px; padding: 16px; display: flex; flex-direction: column; gap: 12px; border: 1px solid var(--border-color); }
.col-header { padding: 12px; font-weight: 700; font-size: 15px; margin-bottom: 4px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; letter-spacing: 0.5px;}
.col-header.todo { background-color: #ffffff; color: #4f46e5; border-bottom: 3px solid #e0e7ff; box-shadow: 0 1px 2px rgba(0,0,0,0.02); }
.col-header.doing { background-color: #ffffff; color: #d97706; border-bottom: 3px solid #fef3c7; box-shadow: 0 1px 2px rgba(0,0,0,0.02); }
.col-header.done { background-color: #ffffff; color: #16a34a; border-bottom: 3px solid #dcfce3; box-shadow: 0 1px 2px rgba(0,0,0,0.02); }

.task-list { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; padding-bottom: 10px; }
.task-card { background: #fff; border-radius: 12px; padding: 16px; box-shadow: 0 2px 6px rgba(0,0,0,0.04); cursor: grab; border-left: 4px solid #818cf8; transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); position: relative; }
.task-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-hover); }
.task-card:active { cursor: grabbing; transform: translateY(0); box-shadow: var(--shadow-light); }
.task-card.doing-card { border-left-color: #fbbf24; }
.task-card.done-card { border-left-color: #34d399; }
.task-title { font-size: 15px; font-weight: 600; margin-bottom: 8px; color: var(--text-main); line-height: 1.4; }
.task-duration { font-size: 13px; color: var(--text-muted); display: flex; align-items: center; gap: 4px; }
</style>