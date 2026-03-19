<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import TaskCard from '@/components/TaskCard.vue'
import type { TaskFormData } from '@/types'
import { TaskStatus } from '@/types'

const taskStore = useTaskStore()
const showAddModal = ref(false)
const isMobileMenuOpen = ref(false)

const formData = reactive<TaskFormData>({
  title: '',
  description: '',
  priority: 'medium',
  dueDate: ''
})

const formErrors = reactive({
  title: '',
  description: ''
})

const validateForm = (): boolean => {
  let isValid = true
  formErrors.title = ''
  formErrors.description = ''

  if (!formData.title.trim()) {
    formErrors.title = '请输入任务标题'
    isValid = false
  } else if (formData.title.length < 2) {
    formErrors.title = '标题至少需要2个字符'
    isValid = false
  }

  if (!formData.description.trim()) {
    formErrors.description = '请输入任务描述'
    isValid = false
  } else if (formData.description.length < 5) {
    formErrors.description = '描述至少需要5个字符'
    isValid = false
  }

  return isValid
}

const handleSubmit = () => {
  if (!validateForm()) return

  taskStore.addTask({
    title: formData.title.trim(),
    description: formData.description.trim(),
    priority: formData.priority,
    dueDate: formData.dueDate || undefined
  })

  formData.title = ''
  formData.description = ''
  formData.priority = 'medium'
  formData.dueDate = ''
  showAddModal.value = false
}

const handleAdvanceTask = (taskId: string) => {
  taskStore.advanceTaskStatus(taskId)
}

const handleDeleteTask = (taskId: string) => {
  if (confirm('确定要删除这个任务吗？')) {
    taskStore.deleteTask(taskId)
  }
}

const stats = computed(() => taskStore.stats)

const statCards = computed(() => [
  { label: '总任务', value: stats.value.total, color: '#6366f1', icon: '📋' },
  { label: '待办', value: stats.value.todo, color: '#6b7280', icon: '○' },
  { label: '进行中', value: stats.value.inProgress, color: '#3b82f6', icon: '◐' },
  { label: '已完成', value: stats.value.completed, color: '#10b981', icon: '●' }
])
</script>

<template>
  <div class="dashboard">
    <!-- 移动端汉堡菜单按钮 -->
    <button class="mobile-menu-btn" @click="isMobileMenuOpen = !isMobileMenuOpen">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    <!-- 侧边栏 -->
    <aside class="sidebar" :class="{ 'mobile-open': isMobileMenuOpen }">
      <div class="sidebar-header">
        <div class="logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <span>任务仪表盘</span>
        </div>
      </div>

      <nav class="sidebar-nav">
        <a href="#" class="nav-item active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          概览
        </a>
        <a href="#" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          任务列表
        </a>
        <a href="#" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            <path d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
          </svg>
          统计分析
        </a>
        <a href="#" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          设置
        </a>
      </nav>

      <div class="sidebar-footer">
        <button class="btn-add-task" @click="showAddModal = true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 4v16m8-8H4" />
          </svg>
          新建任务
        </button>
      </div>
    </aside>

    <!-- 遮罩层 -->
    <div class="sidebar-overlay" :class="{ 'active': isMobileMenuOpen }" @click="isMobileMenuOpen = false"></div>

    <!-- 主内容区 -->
    <main class="main-content">
      <!-- 统计卡片 -->
      <section class="stats-section">
        <div class="stat-card" v-for="(stat, index) in statCards" :key="index" :style="{ '--stat-color': stat.color }">
          <div class="stat-icon">{{ stat.icon }}</div>
          <div class="stat-info">
            <span class="stat-value">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </section>

      <!-- 任务看板 -->
      <section class="board-section">
        <div class="board-header">
          <h2>任务看板</h2>
          <button class="btn-add-mobile" @click="showAddModal = true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 4v16m8-8H4" />
            </svg>
            新建任务
          </button>
        </div>

        <div class="board-columns">
          <!-- 待办列 -->
          <div class="board-column">
            <div class="column-header">
              <span class="column-dot" style="background: #6b7280;"></span>
              <h3>待办</h3>
              <span class="column-count">{{ taskStore.tasksByStatus[TaskStatus.TODO].length }}</span>
            </div>
            <div class="column-content">
              <TaskCard
                v-for="task in taskStore.tasksByStatus[TaskStatus.TODO]"
                :key="task.id"
                :task="task"
                @advance="handleAdvanceTask"
                @delete="handleDeleteTask"
              />
              <div v-if="taskStore.tasksByStatus[TaskStatus.TODO].length === 0" class="empty-state">
                暂无待办任务
              </div>
            </div>
          </div>

          <!-- 进行中列 -->
          <div class="board-column">
            <div class="column-header">
              <span class="column-dot" style="background: #3b82f6;"></span>
              <h3>进行中</h3>
              <span class="column-count">{{ taskStore.tasksByStatus[TaskStatus.IN_PROGRESS].length }}</span>
            </div>
            <div class="column-content">
              <TaskCard
                v-for="task in taskStore.tasksByStatus[TaskStatus.IN_PROGRESS]"
                :key="task.id"
                :task="task"
                @advance="handleAdvanceTask"
                @delete="handleDeleteTask"
              />
              <div v-if="taskStore.tasksByStatus[TaskStatus.IN_PROGRESS].length === 0" class="empty-state">
                暂无进行中任务
              </div>
            </div>
          </div>

          <!-- 已完成列 -->
          <div class="board-column">
            <div class="column-header">
              <span class="column-dot" style="background: #10b981;"></span>
              <h3>已完成</h3>
              <span class="column-count">{{ taskStore.tasksByStatus[TaskStatus.COMPLETED].length }}</span>
            </div>
            <div class="column-content">
              <TaskCard
                v-for="task in taskStore.tasksByStatus[TaskStatus.COMPLETED]"
                :key="task.id"
                :task="task"
                @advance="handleAdvanceTask"
                @delete="handleDeleteTask"
              />
              <div v-if="taskStore.tasksByStatus[TaskStatus.COMPLETED].length === 0" class="empty-state">
                暂无已完成任务
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- 添加任务弹窗 -->
    <div class="modal-overlay" v-if="showAddModal" @click="showAddModal = false">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>新建任务</h3>
          <button class="btn-close" @click="showAddModal = false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form class="modal-body" @submit.prevent="handleSubmit">
          <div class="form-group">
            <label for="title">任务标题 *</label>
            <input
              id="title"
              v-model="formData.title"
              type="text"
              placeholder="输入任务标题"
              :class="{ 'error': formErrors.title }"
            />
            <span class="error-message" v-if="formErrors.title">{{ formErrors.title }}</span>
          </div>
          <div class="form-group">
            <label for="description">任务描述 *</label>
            <textarea
              id="description"
              v-model="formData.description"
              rows="3"
              placeholder="输入任务描述"
              :class="{ 'error': formErrors.description }"
            ></textarea>
            <span class="error-message" v-if="formErrors.description">{{ formErrors.description }}</span>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="priority">优先级</label>
              <select id="priority" v-model="formData.priority">
                <option value="high">高优先级</option>
                <option value="medium">中优先级</option>
                <option value="low">低优先级</option>
              </select>
            </div>
            <div class="form-group">
              <label for="dueDate">截止日期</label>
              <input id="dueDate" v-model="formData.dueDate" type="date" />
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-secondary" @click="showAddModal = false">取消</button>
            <button type="submit" class="btn-primary">创建任务</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  display: flex;
  min-height: 100vh;
  background: #f8fafc;
}

/* 移动端菜单按钮 */
.mobile-menu-btn {
  display: none;
  position: fixed;
  top: 16px;
  left: 16px;
  z-index: 100;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: white;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.mobile-menu-btn svg {
  width: 20px;
  height: 20px;
}

/* 侧边栏 */
.sidebar {
  width: 260px;
  background: white;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 50;
  transition: transform 0.3s ease;
}

.sidebar-header {
  padding: 24px 20px;
  border-bottom: 1px solid #f3f4f6;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 18px;
  font-weight: 700;
  color: #111827;
}

.logo svg {
  width: 28px;
  height: 28px;
  color: #6366f1;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  color: #6b7280;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.nav-item svg {
  width: 20px;
  height: 20px;
}

.nav-item:hover {
  background: #f3f4f6;
  color: #374151;
}

.nav-item.active {
  background: #eff6ff;
  color: #3b82f6;
}

.sidebar-footer {
  padding: 20px;
  border-top: 1px solid #f3f4f6;
}

.btn-add-task {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-add-task svg {
  width: 18px;
  height: 18px;
}

.btn-add-task:hover {
  background: #4f46e5;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
}

.btn-add-task:active {
  transform: translateY(0);
}

/* 遮罩层 */
.sidebar-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 40;
}

.sidebar-overlay.active {
  display: block;
}

/* 主内容区 */
.main-content {
  flex: 1;
  margin-left: 260px;
  padding: 32px;
  max-width: calc(100% - 260px);
}

/* 统计卡片 */
.stats-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
}

.stat-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--stat-color);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #111827;
  line-height: 1;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  margin-top: 4px;
}

/* 任务看板 */
.board-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
}

.board-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.board-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.btn-add-mobile {
  display: none;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-add-mobile svg {
  width: 16px;
  height: 16px;
}

.btn-add-mobile:hover {
  background: #4f46e5;
}

.board-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.board-column {
  background: #f8fafc;
  border-radius: 8px;
  padding: 16px;
  min-height: 400px;
}

.column-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.column-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.column-header h3 {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin: 0;
  flex: 1;
}

.column-count {
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  background: white;
  padding: 2px 8px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.column-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #9ca3af;
  font-size: 14px;
  background: white;
  border-radius: 8px;
  border: 2px dashed #e5e7eb;
}

/* 弹窗 */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 20px;
}

.modal {
  background: white;
  border-radius: 16px;
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: modalSlideIn 0.2s ease;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.btn-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: #f3f4f6;
  color: #6b7280;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.btn-close svg {
  width: 18px;
  height: 18px;
}

.btn-close:hover {
  background: #e5e7eb;
  color: #374151;
}

.modal-body {
  padding: 24px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 6px;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  color: #111827;
  background: white;
  transition: all 0.2s ease;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-group input.error,
.form-group textarea.error {
  border-color: #ef4444;
}

.form-group input.error:focus,
.form-group textarea.error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.error-message {
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: block;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}

.btn-secondary,
.btn-primary {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-secondary {
  background: #f3f4f6;
  color: #374151;
  border: none;
}

.btn-secondary:hover {
  background: #e5e7eb;
}

.btn-primary {
  background: #6366f1;
  color: white;
  border: none;
}

.btn-primary:hover {
  background: #4f46e5;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
}

.btn-primary:active {
  transform: translateY(0);
}

/* 响应式布局 */
@media (max-width: 1024px) {
  .stats-section {
    grid-template-columns: repeat(2, 1fr);
  }

  .board-columns {
    grid-template-columns: 1fr;
  }

  .board-column {
    min-height: auto;
  }
}

@media (max-width: 768px) {
  .mobile-menu-btn {
    display: flex;
  }

  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar.mobile-open {
    transform: translateX(0);
  }

  .main-content {
    margin-left: 0;
    max-width: 100%;
    padding: 72px 16px 24px;
  }

  .stats-section {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .stat-card {
    padding: 16px;
  }

  .stat-icon {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }

  .stat-value {
    font-size: 22px;
  }

  .board-section {
    padding: 16px;
  }

  .btn-add-task {
    display: none;
  }

  .btn-add-mobile {
    display: flex;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .stats-section {
    grid-template-columns: 1fr;
  }
}
</style>
