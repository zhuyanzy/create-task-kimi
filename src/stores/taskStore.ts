import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Task, TaskFormData, TaskStats } from '@/types'
import { TaskStatus } from '@/types'

const generateId = () => Math.random().toString(36).substring(2, 9)

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([
    {
      id: generateId(),
      title: '设计系统架构',
      description: '完成前端架构设计和组件拆分规划',
      status: TaskStatus.COMPLETED,
      priority: 'high',
      createdAt: new Date('2024-01-15'),
      dueDate: new Date('2024-01-20')
    },
    {
      id: generateId(),
      title: '开发用户认证模块',
      description: '实现登录、注册和权限验证功能',
      status: TaskStatus.IN_PROGRESS,
      priority: 'high',
      createdAt: new Date('2024-01-18'),
      dueDate: new Date('2024-01-25')
    },
    {
      id: generateId(),
      title: '编写单元测试',
      description: '为核心组件编写测试用例',
      status: TaskStatus.TODO,
      priority: 'medium',
      createdAt: new Date('2024-01-20'),
      dueDate: new Date('2024-01-30')
    },
    {
      id: generateId(),
      title: '优化性能',
      description: '分析并优化页面加载速度',
      status: TaskStatus.TODO,
      priority: 'low',
      createdAt: new Date('2024-01-22')
    }
  ])

  const tasksByStatus = computed(() => ({
    [TaskStatus.TODO]: tasks.value.filter(t => t.status === TaskStatus.TODO),
    [TaskStatus.IN_PROGRESS]: tasks.value.filter(t => t.status === TaskStatus.IN_PROGRESS),
    [TaskStatus.COMPLETED]: tasks.value.filter(t => t.status === TaskStatus.COMPLETED)
  }))

  const stats = computed<TaskStats>(() => ({
    total: tasks.value.length,
    todo: tasks.value.filter(t => t.status === TaskStatus.TODO).length,
    inProgress: tasks.value.filter(t => t.status === TaskStatus.IN_PROGRESS).length,
    completed: tasks.value.filter(t => t.status === TaskStatus.COMPLETED).length
  }))

  const addTask = (formData: TaskFormData) => {
    const newTask: Task = {
      id: generateId(),
      title: formData.title,
      description: formData.description,
      status: TaskStatus.TODO,
      priority: formData.priority,
      createdAt: new Date(),
      dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined
    }
    tasks.value.push(newTask)
    return newTask
  }

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    const task = tasks.value.find(t => t.id === taskId)
    if (task) {
      task.status = newStatus
      return true
    }
    return false
  }

  const advanceTaskStatus = (taskId: string) => {
    const task = tasks.value.find(t => t.id === taskId)
    if (!task) return false

    const statusFlow: TaskStatus[] = [TaskStatus.TODO, TaskStatus.IN_PROGRESS, TaskStatus.COMPLETED]
    const currentIndex = statusFlow.indexOf(task.status)
    
    if (currentIndex < statusFlow.length - 1) {
      task.status = statusFlow[currentIndex + 1]
      return true
    }
    return false
  }

  const deleteTask = (taskId: string) => {
    const index = tasks.value.findIndex(t => t.id === taskId)
    if (index > -1) {
      tasks.value.splice(index, 1)
      return true
    }
    return false
  }

  return {
    tasks,
    tasksByStatus,
    stats,
    addTask,
    updateTaskStatus,
    advanceTaskStatus,
    deleteTask
  }
})
