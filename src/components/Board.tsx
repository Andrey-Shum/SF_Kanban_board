import { useEffect, useState } from 'react'
import { initialTasks } from '../data/initialTasks'
import type { Task, TaskStatus } from '../types/Task'
import './Board.css'
import Column from './Column'

const STORAGE_KEY = 'kanban-tasks'

function getSavedTasks(): Task[] {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY)

    if (!savedTasks) {
      return initialTasks
    }

    const parsedTasks: unknown = JSON.parse(savedTasks)

    return Array.isArray(parsedTasks)
      ? (parsedTasks as Task[])
      : initialTasks
  } catch {
    return initialTasks
  }
}

function Board() {
  const [tasks, setTasks] = useState<Task[]>(getSavedTasks)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description: '',
      status: 'backlog',
    }

    setTasks((currentTasks) => [...currentTasks, newTask])
  }

  const handleMoveTask = (taskId: string, newStatus: TaskStatus) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task,
      ),
    )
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
          onMoveTask={handleMoveTask}
        />

        <Column
          title="Ready"
          tasks={tasks.filter((task) => task.status === 'ready')}
          onMoveTask={handleMoveTask}
        />

        <Column
          title="In Progress"
          tasks={tasks.filter((task) => task.status === 'in-progress')}
          onMoveTask={handleMoveTask}
        />

        <Column
          title="Finished"
          tasks={tasks.filter((task) => task.status === 'finished')}
          onMoveTask={handleMoveTask}
        />
      </div>
    </section>
  )
}

export default Board
