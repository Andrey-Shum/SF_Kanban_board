import type { TaskStatus } from '../types/Task'

// Допустимые переходы задачи между статусами
export const taskTransitions: Record<TaskStatus, TaskStatus[]> = {
    backlog: ['ready'],
    ready: ['in-progress'],
    'in-progress': ['finished'],
    finished: [],
}

// Названия статусов для отображения в интерфейсе
export const taskStatusLabels: Record<TaskStatus, string> = {
    backlog: 'Backlog',
    ready: 'Ready',
    'in-progress': 'In Progress',
    finished: 'Finished',
}
