import type { Dispatch, SetStateAction } from 'react'
import type { Task, TaskStatus } from '../types/Task'
import './Board.css'
import Column from './Column'

interface BoardProps {
    tasks: Task[]
    setTasks: Dispatch<SetStateAction<Task[]>>
}

function Board({ tasks, setTasks }: BoardProps) {
    // Распределяем задачи по колонкам в зависимости от их статуса
    const backlogTasks = tasks.filter((task) => task.status === 'backlog')
    const readyTasks = tasks.filter((task) => task.status === 'ready')
    const inProgressTasks = tasks.filter(
        (task) => task.status === 'in-progress',
    )
    const finishedTasks = tasks.filter((task) => task.status === 'finished')

    // Создаём новую задачу и добавляем её в Backlog
    const handleAddTask = (title: string) => {
        const newTask: Task = {
            id: crypto.randomUUID(),
            title,
            description: '',
            status: 'backlog',
        }

        setTasks((currentTasks) => [...currentTasks, newTask])
    }

    // Изменяем статус выбранной задачи
    const handleMoveTask = (taskId: string, newStatus: TaskStatus) => {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === taskId ? { ...task, status: newStatus } : task,
            ),
        )
    }

    return (
        <section className="board">
            <div className="board__columns">
                <Column
                    title="Backlog"
                    tasks={backlogTasks}
                    onAddTask={handleAddTask}
                    onMoveTask={handleMoveTask}
                />

                <Column
                    title="Ready"
                    tasks={readyTasks}
                    availableTasks={backlogTasks}
                    nextStatus="ready"
                    onMoveTask={handleMoveTask}
                />

                <Column
                    title="In Progress"
                    tasks={inProgressTasks}
                    availableTasks={readyTasks}
                    nextStatus="in-progress"
                    onMoveTask={handleMoveTask}
                />

                <Column
                    title="Finished"
                    tasks={finishedTasks}
                    availableTasks={inProgressTasks}
                    nextStatus="finished"
                    onMoveTask={handleMoveTask}
                />
            </div>
        </section>
    )
}

export default Board
