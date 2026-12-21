import type { Task } from '../types/Task'
import './TaskCard.css'

interface TaskCardProps {
  task: Task
}

function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="task-card">
      <h4 className="task-card__title">{task.title}</h4>
    </article>
  )
}

export default TaskCard
