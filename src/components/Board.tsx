import './Board.css'
import Column from './Column'

function Board() {
  return (
    <section className="board">
      <h2 className="board__title">Kanban Board</h2>

      <div className="board__columns">
        <Column title="Backlog" />
        <Column title="Ready" />
        <Column title="In Progress" />
        <Column title="Finished" />
      </div>
    </section>
  )
}

export default Board
