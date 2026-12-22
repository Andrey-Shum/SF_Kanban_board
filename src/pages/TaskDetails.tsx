import { Link, useParams } from 'react-router-dom'
import type { Task } from '../types/Task'
import './TaskDetails.css'

interface TaskDetailsProps {
    tasks: Task[]
    onUpdateDescription: (taskId: string, description: string) => void
}

function TaskDetails({ tasks, onUpdateDescription }: TaskDetailsProps) {
    // Получаем идентификатор задачи из адресной строки
    const { id } = useParams<{ id: string }>()

    // Находим задачу с соответствующим идентификатором
    const task = tasks.find((item) => item.id === id)

    // Показываем сообщение, если задача не найдена
    if (!task) {
        return (
            <section className="task-details">
                <h2>Task not found</h2>
                <Link to="/">Return to board</Link>
            </section>
        )
    }

    return (
        <section className="task-details">
            {/* Кнопка закрытия возвращает пользователя на доску */}
            <Link
                className="task-details__close"
                to="/"
                aria-label="Close task details"
            >
                <span className="task-details__close-line" />
                <span className="task-details__close-line" />
            </Link>

            <h2 className="task-details__title">{task.title}</h2>

            {/* Поле редактирования описания задачи */}
            <textarea
                className="task-details__description"
                id="task-description"
                value={task.description}
                onChange={(event) =>
                    onUpdateDescription(task.id, event.target.value)
                }
                placeholder="This task has no description"
                aria-label="Task description"
            />
        </section>
    )
}

export default TaskDetails
