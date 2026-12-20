import './App.css'
import Board from './components/Board'

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>Awesome Kanban Board</h1>
      </header>

      <Board />
    </main>
  )
}

export default App
