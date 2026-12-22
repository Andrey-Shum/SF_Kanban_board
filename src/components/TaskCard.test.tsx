import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { MemoryRouter } from 'react-router-dom'
import TaskCard from './TaskCard'

const task = {
    id: 'task-1',
    title: 'Test task',
    description: '',
    status: 'backlog' as const,
}

describe('TaskCard', () => {
    test('renders task title and details link', () => {
        render(
            <MemoryRouter>
                <TaskCard task={task} onMoveTask={jest.fn()} />
            </MemoryRouter>,
        )

        expect(screen.getByText('Test task')).toBeInTheDocument()
        expect(screen.getByRole('link')).toHaveAttribute(
            'href',
            '/tasks/task-1',
        )
    })

    test('shows the next available status', () => {
        render(
            <MemoryRouter>
                <TaskCard task={task} onMoveTask={jest.fn()} />
            </MemoryRouter>,
        )

        const select = screen.getByRole('combobox', {
            name: 'Move Test task',
        })

        expect(select).toBeInTheDocument()
        expect(
            screen.getByRole('option', { name: /ready/i }),
        ).toBeInTheDocument()
    })
})
