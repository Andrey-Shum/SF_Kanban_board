import { useState } from 'react'
import type { Task, TaskStatus } from '../types/Task'
import TaskCard from './TaskCard'
import AddTaskForm from './AddTaskForm'
import './Column.css'

interface ColumnProps {
    title: string
    tasks: Task[]
    availableTasks?: Task[]
    nextStatus?: TaskStatus
    onAddTask?: (title: string) => void
    onMoveTask: (taskId: string, newStatus: TaskStatus) => void
}

function Column({
    title,
    tasks,
    availableTasks = [],
    nextStatus,
    onAddTask,
    onMoveTask,
}: ColumnProps) {
    // Состояние определяет, открыта ли форма добавления или выбора задачи
    const [isFormOpen, setIsFormOpen] = useState(false)

    // Добавляем задачу и закрываем форму
    const handleAddTask = (taskTitle: string) => {
        onAddTask?.(taskTitle)
        setIsFormOpen(false)
    }

    // Перемещаем выбранную задачу в следующую колонку
    const handleSelectTask = (taskId: string) => {
        if (nextStatus) {
            onMoveTask(taskId, nextStatus)
        }

        setIsFormOpen(false)
    }

    return (
        <section className="column">
            <h3 className="column__title">{title}</h3>

            {/* Список задач текущей колонки */}
            <div className="column__tasks">
                {tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onMoveTask={onMoveTask}
                    />
                ))}
            </div>

            {/* Форма добавления задачи или список доступных для перемещения задач */}
            <div className="column__add-task">
                {isFormOpen ? (
                    onAddTask ? (
                        <AddTaskForm
                            onAdd={handleAddTask}
                            onCancel={() => setIsFormOpen(false)}
                        />
                    ) : (
                        <div className="column__task-options">
                            {availableTasks.map((task) => (
                                <button
                                    key={task.id}
                                    className="column__task-option"
                                    type="button"
                                    onClick={() => handleSelectTask(task.id)}
                                >
                                    {task.title}
                                </button>
                            ))}

                            <button
                                className="column__task-cancel"
                                type="button"
                                onClick={() => setIsFormOpen(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    )
                ) : (
                    <button
                        className="column__add-button"
                        type="button"
                        disabled={!onAddTask && availableTasks.length === 0}
                        onClick={() => setIsFormOpen(true)}
                    >
                        + Add card
                    </button>
                )}
            </div>
        </section>
    )
}

export default Column
