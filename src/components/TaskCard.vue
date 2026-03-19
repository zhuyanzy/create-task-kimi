<script setup lang="ts">
import { computed } from 'vue'
import type { Task } from '@/types'
import { TaskStatus } from '@/types'

interface Props {
  task: Task
}

const props = defineProps<Props>()

const emit = defineEmits<{
  advance: [taskId: string]
  delete: [taskId: string]
}>()

const priorityConfig = computed(() => {
  const configs = {
    high: { label: '高优先级', color: '#ef4444', bg: '#fef2f2' },
    medium: { label: '中优先级', color: '#f59e0b', bg: '#fffbeb' },
    low: { label: '低优先级', color: '#10b981', bg: '#ecfdf5' }
  }
  return configs[props.task.priority]
})

const statusConfig = computed(() => {
  const configs = {
    [TaskStatus.TODO]: { label: '待办', color: '#6b7280', icon: '○' },
    [TaskStatus.IN_PROGRESS]: { label: '进行中', color: '#3b82f6', icon: '◐' },
    [TaskStatus.COMPLETED]: { label: '已完成', color: '#10b981', icon: '●' }
  }
  return configs[props.task.status]
})

const canAdvance = computed(() => props.task.status !== TaskStatus.COMPLETED)

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('zh-CN', {
    month: 'short',
    day: 'numeric'
  }).format(date)
}

const handleAdvance = () => {
  if (canAdvance.value) {
    emit('advance', props.task.id)
  }
}

const handleDelete = () => {
  emit('delete', props.task.id)
}
</script>

<template>
  <div class="task-card" :class="`status-${task.status}`">
    <div class="task-header">
      <span class="priority-badge" :style="{ color: priorityConfig.color, backgroundColor: priorityConfig.bg }">
        {{ priorityConfig.label }}
      </span>
      <span class="status-indicator" :style="{ color: statusConfig.color }">
        <span class="status-icon">{{ statusConfig.icon }}</span>
        {{ statusConfig.label }}
      </span>
    </div>
    
    <h3 class="task-title">{{ task.title }}</h3>
    <p class="task-description">{{ task.description }}</p>
    
    <div class="task-footer">
      <div class="task-meta">
        <span class="meta-item" v-if="task.dueDate">
          <svg class="meta-icon" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" />
          </svg>
          {{ formatDate(task.dueDate) }}
        </span>
        <span class="meta-item">
          <svg class="meta-icon" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
          </svg>
          {{ formatDate(task.createdAt) }}
        </span>
      </div>
      
      <div class="task-actions">
        <button 
          v-if="canAdvance" 
          class="btn-advance"
          @click="handleAdvance"
          title="推进任务状态"
        >
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </button>
        <button 
          class="btn-delete"
          @click="handleDelete"
          title="删除任务"
        >
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.task-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.task-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.task-card:active {
  transform: translateY(0);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.task-card.status-completed {
  opacity: 0.85;
  background: linear-gradient(to right, #f9fafb, #ffffff);
}

.task-card.status-completed .task-title {
  text-decoration: line-through;
  color: #9ca3af;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.priority-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-indicator {
  font-size: 12px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;
}

.status-icon {
  font-size: 14px;
}

.task-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  line-height: 1.4;
}

.task-description {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.task-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #f3f4f6;
}

.task-meta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.meta-item {
  font-size: 12px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  gap: 4px;
}

.meta-icon {
  width: 14px;
  height: 14px;
}

.task-actions {
  display: flex;
  gap: 8px;
}

.btn-advance,
.btn-delete {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.btn-advance {
  background: #eff6ff;
  color: #3b82f6;
}

.btn-advance:hover {
  background: #3b82f6;
  color: white;
}

.btn-advance:active {
  transform: scale(0.95);
}

.btn-delete {
  background: #fef2f2;
  color: #ef4444;
}

.btn-delete:hover {
  background: #ef4444;
  color: white;
}

.btn-delete:active {
  transform: scale(0.95);
}

.btn-advance svg,
.btn-delete svg {
  width: 16px;
  height: 16px;
}
</style>
