import { initialTasks } from '../data/initialTasks'
import './Board.css'
import Column from './Column'

function Board() {
  return (
    <section className="board">
      <h2 className="board__title">Kanban Board</h2>

      <div className="board__columns">
        <Column
          title="Backlog"
          tasks={initialTasks.filter((task) => task.status === 'backlog')}
        />

        <Column
          title="Ready"
          tasks={initialTasks.filter((task) => task.status === 'ready')}
        />

        <Column
          title="In Progress"
          tasks={initialTasks.filter(
            (task) => task.status === 'in-progress',
          )}
        />

        <Column
          title="Finished"
          tasks={initialTasks.filter(
            (task) => task.status === 'finished',
          )}
        />
      </div>
    </section>
  )
}

export default Board
