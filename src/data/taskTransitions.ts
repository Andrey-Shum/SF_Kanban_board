import type { TaskStatus } from '../types/Task'

// Допустимые переходы задачи между статусами
export const taskTransitions: Record<TaskStatus, TaskStatus[]> = {
    backlog: ['ready'],
    ready: ['backlog', 'in-progress'],
    'in-progress': ['ready', 'finished'],
    finished: ['in-progress'],
}

// Названия статусов для отображения в интерфейсе
export const taskStatusLabels: Record<TaskStatus, string> = {
    backlog: 'Backlog',
    ready: 'Ready',
    'in-progress': 'In Progress',
    finished: 'Finished',
}
