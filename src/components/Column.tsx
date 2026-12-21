import type { Task } from '../types/Task'
import TaskCard from './TaskCard'
import './Column.css'

interface ColumnProps {
  title: string
  tasks: Task[]
}

function Column({ title, tasks }: ColumnProps) {
  return (
    <section className="column">
      <h3 className="column__title">{title}</h3>

      <div className="column__tasks">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </section>
  )
}

export default Column
