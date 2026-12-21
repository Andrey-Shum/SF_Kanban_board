import { Link, useParams } from 'react-router-dom'
import type { Task } from '../types/Task'
import './TaskDetails.css'

interface TaskDetailsProps {
    tasks: Task[]
    onUpdateDescription: (taskId: string, description: string) => void
}

function TaskDetails({ tasks, onUpdateDescription }: TaskDetailsProps) {
    const { id } = useParams<{ id: string }>()
    const task = tasks.find((item) => item.id === id)

    if (!task) {
        return (
            <section>
                <h2>Task not found</h2>
                <Link to="/">Return to board</Link>
            </section>
        )
    }

    return (
        <section className="task-details">
            <Link className="task-details__back" to="/">
                Back to board
            </Link>

            <h2 className="task-details__title">{task.title}</h2>

            <label className="task-details__label" htmlFor="task-description">
                Description
            </label>

            <textarea
                className="task-details__description"
                id="task-description"
                value={task.description}
                onChange={(event) =>
                    onUpdateDescription(task.id, event.target.value)
                }
                placeholder="Add a description..."
            />
        </section>
    )
}

export default TaskDetails
