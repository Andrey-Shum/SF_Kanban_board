// Допустимые статусы задачи на Kanban-доске
export type TaskStatus = 'backlog' | 'ready' | 'in-progress' | 'finished'

// Структура данных одной задачи
export interface Task {
    id: string
    title: string
    description: string
    status: TaskStatus
}
