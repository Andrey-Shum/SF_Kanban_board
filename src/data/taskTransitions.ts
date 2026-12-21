import type { TaskStatus } from '../types/Task'

export const taskTransitions: Record<TaskStatus, TaskStatus[]> = {
    backlog: ['ready'],
    ready: ['backlog', 'in-progress'],
    'in-progress': ['ready', 'finished'],
    finished: ['in-progress'],
}

export const taskStatusLabels: Record<TaskStatus, string> = {
    backlog: 'Backlog',
    ready: 'Ready',
    'in-progress': 'In Progress',
    finished: 'Finished',
}
