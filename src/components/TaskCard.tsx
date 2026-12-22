import { Link } from 'react-router-dom'
import type { Task, TaskStatus } from '../types/Task'
import { taskStatusLabels, taskTransitions } from '../data/taskTransitions'
import './TaskCard.css'

interface TaskCardProps {
    task: Task
    onMoveTask: (taskId: string, newStatus: TaskStatus) => void
}

function TaskCard({ task, onMoveTask }: TaskCardProps) {
    // Получаем список статусов, в которые можно переместить задачу
    const availableStatuses = taskTransitions[task.status]

    return (
        <article className="task-card">
            <h4 className="task-card__title">
                <Link to={`/tasks/${task.id}`}>{task.title}</Link>
            </h4>

            {/* Выбор нового статуса задачи */}
            {availableStatuses.length > 0 && (
                <select
                    className="task-card__status"
                    value=""
                    onChange={(event) =>
                        onMoveTask(task.id, event.target.value as TaskStatus)
                    }
                    aria-label={`Move ${task.title}`}
                >
                    <option value="" disabled>
                        Move to...
                    </option>

                    {availableStatuses.map((status) => (
                        <option key={status} value={status}>
                            {taskStatusLabels[status]}
                        </option>
                    ))}
                </select>
            )}
        </article>
    )
}

export default TaskCard
