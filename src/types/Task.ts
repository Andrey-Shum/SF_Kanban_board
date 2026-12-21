export type TaskStatus = 'backlog' | 'ready' | 'in-progress' | 'finished'

export interface Task {
    id: string
    title: string
    description: string
    status: TaskStatus
}
