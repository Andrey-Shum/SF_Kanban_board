import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Board from './Board'
import type { Task } from '../types/Task'

describe('Board', () => {
    const mockSetTasks = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()

        Object.defineProperty(globalThis, 'crypto', {
            value: {
                randomUUID: () => 'new-task-id',
            },
            configurable: true,
        })
    })

    const renderBoard = (tasks: Task[] = []) =>
        render(
            <MemoryRouter>
                <Board tasks={tasks} setTasks={mockSetTasks} />
            </MemoryRouter>,
        )

    test('renders all four columns', () => {
        renderBoard()

        expect(screen.getByText('Backlog')).toBeInTheDocument()
        expect(
            screen.getByText('Ready', { selector: 'h3' }),
        ).toBeInTheDocument()
        expect(screen.getByText('In Progress')).toBeInTheDocument()
        expect(screen.getByText('Finished')).toBeInTheDocument()
    })

    test('adds a new task to Backlog', () => {
        renderBoard()

        const backlogColumn = screen.getByText('Backlog').closest('section')

        fireEvent.click(
            within(backlogColumn!).getByRole('button', {
                name: '+ Add card',
            }),
        )

        fireEvent.change(
            screen.getByPlaceholderText('Enter a title for this card...'),
            { target: { value: 'New task' } },
        )

        fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

        expect(mockSetTasks).toHaveBeenCalled()

        const updateTasks = mockSetTasks.mock.calls[0][0]
        const result = updateTasks([])

        expect(result).toEqual([
            {
                id: 'new-task-id',
                title: 'New task',
                description: '',
                status: 'backlog',
            },
        ])
    })

    test('moves a task from Backlog to Ready', () => {
        const task: Task = {
            id: 'task-1',
            title: 'Test task',
            description: '',
            status: 'backlog',
        }

        renderBoard([task])

        const readyColumn = screen
            .getByText('Ready', {
                selector: 'h3',
            })
            .closest('section')

        fireEvent.click(
            within(readyColumn!).getByRole('button', {
                name: '+ Add card',
            }),
        )

        fireEvent.click(screen.getByRole('button', { name: 'Test task' }))

        expect(mockSetTasks).toHaveBeenCalled()

        const updateTasks = mockSetTasks.mock.calls[0][0]
        const result = updateTasks([task])

        expect(result[0].status).toBe('ready')
    })
})
