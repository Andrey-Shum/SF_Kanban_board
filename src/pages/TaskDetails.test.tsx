import { fireEvent, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import TaskDetails from './TaskDetails'

const task = {
    id: 'task-1',
    title: 'Test task',
    description: '',
    status: 'backlog' as const,
}

const renderTaskDetails = (tasks = [task]) => {
    const onUpdateDescription = jest.fn()

    render(
        <MemoryRouter initialEntries={['/tasks/task-1']}>
            <Routes>
                <Route
                    path="/tasks/:id"
                    element={
                        <TaskDetails
                            tasks={tasks}
                            onUpdateDescription={onUpdateDescription}
                        />
                    }
                />
                <Route path="/" element={<h1>Board</h1>} />
            </Routes>
        </MemoryRouter>,
    )

    return { onUpdateDescription }
}

describe('TaskDetails', () => {
    test('renders the task title and empty description placeholder', () => {
        renderTaskDetails()

        expect(screen.getByText('Test task')).toBeInTheDocument()
        expect(
            screen.getByPlaceholderText('This task has no description'),
        ).toBeInTheDocument()
    })

    test('calls onUpdateDescription when the description changes', () => {
        const { onUpdateDescription } = renderTaskDetails()

        fireEvent.change(screen.getByLabelText('Task description'), {
            target: { value: 'Updated description' },
        })

        expect(onUpdateDescription).toHaveBeenCalledWith(
            'task-1',
            'Updated description',
        )
    })

    test('navigates to the board when the close button is clicked', () => {
        renderTaskDetails()

        fireEvent.click(
            screen.getByRole('link', { name: 'Close task details' }),
        )

        expect(
            screen.getByRole('heading', { name: 'Board' }),
        ).toBeInTheDocument()
    })

    test('shows a message when the task does not exist', () => {
        renderTaskDetails([])

        expect(screen.getByText('Task not found')).toBeInTheDocument()
    })
})
