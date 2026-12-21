import { useState } from 'react'
import type { Task, TaskStatus } from '../types/Task'
import TaskCard from './TaskCard'
import AddTaskForm from './AddTaskForm'
import './Column.css'

interface ColumnProps {
    title: string
    tasks: Task[]
    isBacklog?: boolean
    onAddTask?: (title: string) => void
    onMoveTask: (taskId: string, newStatus: TaskStatus) => void
}

function Column({
    title,
    tasks,
    isBacklog = false,
    onAddTask,
    onMoveTask,
}: ColumnProps) {
    const [isFormOpen, setIsFormOpen] = useState(false)

    const handleAddTask = (taskTitle: string) => {
        onAddTask?.(taskTitle)
        setIsFormOpen(false)
    }

    return (
        <section className="column">
            <h3 className="column__title">{title}</h3>

            <div className="column__tasks">
                {tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onMoveTask={onMoveTask}
                    />
                ))}
            </div>

            {isBacklog && (
                <div className="column__add-task">
                    {isFormOpen ? (
                        <AddTaskForm
                            onAdd={handleAddTask}
                            onCancel={() => setIsFormOpen(false)}
                        />
                    ) : (
                        <button
                            className="column__add-button"
                            type="button"
                            onClick={() => setIsFormOpen(true)}
                        >
                            + Add a card
                        </button>
                    )}
                </div>
            )}
        </section>
    )
}

export default Column
