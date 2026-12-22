import { fireEvent, render, screen } from '@testing-library/react'
import Column from './Column'
import type { Task } from '../types/Task'

const mockTask: Task = {
    id: 'task-1',
    title: 'Test task',
    description: '',
    status: 'backlog',
}

describe('Column', () => {
    const mockOnAddTask = jest.fn()
    const mockOnMoveTask = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
    })

    test('renders column title and add button', () => {
        render(
            <Column
                title="Backlog"
                tasks={[]}
                onAddTask={mockOnAddTask}
                onMoveTask={mockOnMoveTask}
            />,
        )

        expect(screen.getByText('Backlog')).toBeInTheDocument()
        expect(
            screen.getByRole('button', { name: '+ Add card' }),
        ).toBeInTheDocument()
    })

    test('opens the add task form', () => {
        render(
            <Column
                title="Backlog"
                tasks={[]}
                onAddTask={mockOnAddTask}
                onMoveTask={mockOnMoveTask}
            />,
        )

        fireEvent.click(screen.getByRole('button', { name: '+ Add card' }))

        expect(
            screen.getByPlaceholderText('Enter a title for this card...'),
        ).toBeInTheDocument()
    })

    test('shows available tasks when add button is clicked', () => {
        render(
            <Column
                title="Ready"
                tasks={[]}
                availableTasks={[mockTask]}
                nextStatus="ready"
                onMoveTask={mockOnMoveTask}
            />,
        )

        fireEvent.click(screen.getByRole('button', { name: '+ Add card' }))

        expect(
            screen.getByRole('button', { name: 'Test task' }),
        ).toBeInTheDocument()
    })

    test('moves selected task to the next status', () => {
        render(
            <Column
                title="Ready"
                tasks={[]}
                availableTasks={[mockTask]}
                nextStatus="ready"
                onMoveTask={mockOnMoveTask}
            />,
        )

        fireEvent.click(screen.getByRole('button', { name: '+ Add card' }))
        fireEvent.click(screen.getByRole('button', { name: 'Test task' }))

        expect(mockOnMoveTask).toHaveBeenCalledWith('task-1', 'ready')
    })

    test('disables add button when no tasks are available', () => {
        render(
            <Column
                title="Ready"
                tasks={[]}
                availableTasks={[]}
                nextStatus="ready"
                onMoveTask={mockOnMoveTask}
            />,
        )

        expect(
            screen.getByRole('button', { name: '+ Add card' }),
        ).toBeDisabled()
    })

    test('closes the task selection after clicking Cancel', () => {
        render(
            <Column
                title="Ready"
                tasks={[]}
                availableTasks={[mockTask]}
                nextStatus="ready"
                onMoveTask={mockOnMoveTask}
            />,
        )

        fireEvent.click(screen.getByRole('button', { name: '+ Add card' }))
        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

        expect(
            screen.getByRole('button', { name: '+ Add card' }),
        ).toBeInTheDocument()
    })
})
