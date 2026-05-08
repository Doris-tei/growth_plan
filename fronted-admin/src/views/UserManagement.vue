<template>
  <div class="user-management">
    <el-card>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
        <span style="font-weight: 700; font-size: 18px; color: var(--text-main); letter-spacing: 0.5px;">用户管理系统</span>
        <el-button type="primary" @click="openDialog('add')">新增用户</el-button>
      </div>
      
      <el-table :data="tableData" style="width: 100%" border>
        <el-table-column prop="id" label="ID" min-width="120" />
        <el-table-column label="头像" width="80">
          <template #default="{ row }">
            <el-avatar :src="row.avatar" size="small" />
          </template>
        </el-table-column>
        <el-table-column prop="username" label="昵称" min-width="120" />
        <el-table-column prop="account" label="账号" min-width="180" />
        <el-table-column prop="role" label="角色" min-width="100">
          <template #default="{ row }">
            <el-tag :type="row.role === '管理员' ? 'danger' : 'success'">{{ row.role }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="frequency_free" label="免费额度" min-width="100" />
        <el-table-column prop="frequency_cost" label="付费额度" min-width="100" />
        <el-table-column label="创建时间" min-width="180">
          <template #default="{ row }">
            {{ formatDate(row.created_at) }}
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="openDialog('edit', row)">编辑</el-button>
            <el-button size="small" type="success" plain @click="viewUserGoals(row)">查看目标</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 增改弹窗表单 -->
    <el-dialog :title="dialogType === 'add' ? '新增用户' : '编辑用户'" v-model="dialogVisible" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="昵称">
          <el-input v-model="form.username" maxlength="8" placeholder="最长8个字符" />
        </el-form-item>
        <el-form-item label="账号">
          <el-input v-model="form.account" :disabled="dialogType === 'edit'" />
        </el-form-item>
        <el-form-item label="密码" v-if="dialogType === 'add'">
          <el-input v-model="form.password" type="password" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="form.role" placeholder="请选择角色" style="width: 100%">
            <el-option label="普通用户" value="普通用户" />
            <el-option label="管理员" value="管理员" />
          </el-select>
        </el-form-item>
        <el-form-item label="免费额度">
          <el-input-number v-model="form.frequency_free" :min="0" />
        </el-form-item>
        <el-form-item label="付费额度">
          <el-input-number v-model="form.frequency_cost" :min="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from 'axios'

const emit = defineEmits(['view-goals'])

const tableData = ref([])
const dialogVisible = ref(false)
const dialogType = ref('add') // 'add' 或是 'edit'
const form = ref({
  username: '',
  account: '',
  password: '',
  role: '普通用户',
  frequency_free: 5,
  frequency_cost: 0
})

const fetchUsers = async () => {
  try {
    const response = await axios.get('http://localhost:3000/api/users/list')
    if (response.data.success) {
      tableData.value = response.data.data
    }
  } catch (error) {
    ElMessage.error('获取用户数据失败，请确保后端服务已启动')
  }
}

const openDialog = (type, row = null) => {
  dialogType.value = type
  if (type === 'edit' && row) {
    form.value = { ...row }
  } else {
    form.value = { username: '', account: '', password: '', role: '普通用户', frequency_free: 5, frequency_cost: 0 }
  }
  dialogVisible.value = true
}

const handleSubmit = async () => {
  try {
    if (dialogType.value === 'add') {
      await axios.post('http://localhost:3000/api/users', form.value)
      ElMessage.success('新增用户成功')
    } else {
      // 编辑更新
      await axios.put(`http://localhost:3000/api/users/${form.value.id}`, form.value)
      ElMessage.success('更新用户成功')
    }
    dialogVisible.value = false
    fetchUsers() // 提交后重新拉取最新数据
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该用户吗？此操作不可恢复', '警告', { type: 'warning' })
    await axios.delete(`http://localhost:3000/api/users/${id}`)
    ElMessage.success('删除成功')
    fetchUsers() // 删除后重新拉取最新数据
  } catch (error) {
    if (error !== 'cancel') ElMessage.error('删除失败')
  }
}

const viewUserGoals = (user) => {
  emit('view-goals', user)
}

// 格式化日期显示
const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`
}

onMounted(() => fetchUsers())
</script>