import { useState } from 'react'
import { initialTasks } from '../data/initialTasks'
import type { Task } from '../types/Task'
import './Board.css'
import Column from './Column'

function Board() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description: '',
      status: 'backlog',
    }

    setTasks((currentTasks) => [...currentTasks, newTask])
  }

  return (
    <section className="board">
      <h2 className="board__title">Kanban Board</h2>

      <div className="board__columns">
        <Column
          title="Backlog"
          tasks={tasks.filter((task) => task.status === 'backlog')}
          isBacklog
          onAddTask={handleAddTask}
        />

        <Column
          title="Ready"
          tasks={tasks.filter((task) => task.status === 'ready')}
        />

        <Column
          title="In Progress"
          tasks={tasks.filter((task) => task.status === 'in-progress')}
        />

        <Column
          title="Finished"
          tasks={tasks.filter((task) => task.status === 'finished')}
        />
      </div>
    </section>
  )
}

export default Board
