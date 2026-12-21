import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { initialTasks } from './data/initialTasks'
import type { Task } from './types/Task'
import Board from './components/Board'
import TaskDetails from './pages/TaskDetails'
import UserMenu from './components/UserMenu'
import './App.css'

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

function App() {
    const [tasks, setTasks] = useState<Task[]>(getSavedTasks)

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    }, [tasks])

    const activeTasksCount = tasks.filter(
        (task) => task.status === 'backlog',
    ).length

    const finishedTasksCount = tasks.filter(
        (task) => task.status === 'finished',
    ).length

    const handleUpdateDescription = (taskId: string, description: string) => {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === taskId ? { ...task, description } : task,
            ),
        )
    }

    return (
        <BrowserRouter>
            <div className="app">
                <header className="app__header">
                    <h1>Awesome Kanban Board</h1>
                    <UserMenu />
                </header>

                <main className="app__content">
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <Board tasks={tasks} setTasks={setTasks} />
                            }
                        />

                        <Route
                            path="/tasks/:id"
                            element={
                                <TaskDetails
                                    tasks={tasks}
                                    onUpdateDescription={
                                        handleUpdateDescription
                                    }
                                />
                            }
                        />
                    </Routes>
                </main>

                <footer className="app__footer">
                    <div className="app__counters">
                        <p>
                            Active tasks: <strong>{activeTasksCount}</strong>
                        </p>
                        <p>
                            Finished tasks:{' '}
                            <strong>{finishedTasksCount}</strong>
                        </p>
                    </div>

                    <p className="app__copyright">
                        Kanban board by &lt;NAME&gt;, &lt;YEAR&gt;
                    </p>
                </footer>
            </div>
        </BrowserRouter>
    )
}

export default App
