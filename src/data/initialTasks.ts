import type { Task } from '../types/Task'

// Начальный список задач для заполнения Kanban-доски
export const initialTasks: Task[] = [
    {
        id: '1',
        title: 'Learn HTML and CSS',
        description: 'Study the basics of HTML and CSS.',
        status: 'backlog',
    },
    {
        id: '2',
        title: 'Learn JavaScript',
        description: 'Study JavaScript fundamentals.',
        status: 'backlog',
    },
    {
        id: '3',
        title: 'Learn React',
        description: 'Study React components and hooks.',
        status: 'ready',
    },
    {
        id: '4',
        title: 'Create a Kanban Board',
        description: 'Build a task management application.',
        status: 'in-progress',
    },
    {
        id: '5',
        title: 'Set up the project',
        description: 'Initialize the React and TypeScript project.',
        status: 'finished',
    },
]
