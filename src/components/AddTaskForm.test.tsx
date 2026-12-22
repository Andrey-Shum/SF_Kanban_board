import { fireEvent, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import AddTaskForm from './AddTaskForm'

describe('AddTaskForm', () => {
    test('renders input and action buttons', () => {
        render(<AddTaskForm onAdd={jest.fn()} onCancel={jest.fn()} />)

        expect(
            screen.getByPlaceholderText('Enter a title for this card...'),
        ).toBeInTheDocument()
        expect(
            screen.getByRole('button', { name: 'Submit' }),
        ).toBeInTheDocument()
        expect(
            screen.getByRole('button', { name: 'Cancel' }),
        ).toBeInTheDocument()
    })

    test('does not add a task when the title is empty', () => {
        const onAdd = jest.fn()

        render(<AddTaskForm onAdd={onAdd} onCancel={jest.fn()} />)

        fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

        expect(onAdd).not.toHaveBeenCalled()
    })

    test('adds a task with trimmed title', () => {
        const onAdd = jest.fn()

        render(<AddTaskForm onAdd={onAdd} onCancel={jest.fn()} />)

        fireEvent.change(
            screen.getByPlaceholderText('Enter a title for this card...'),
            { target: { value: '  New task  ' } },
        )

        fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

        expect(onAdd).toHaveBeenCalledWith('New task')
    })

    test('clears the input after adding a task', () => {
        render(<AddTaskForm onAdd={jest.fn()} onCancel={jest.fn()} />)

        const input = screen.getByPlaceholderText(
            'Enter a title for this card...',
        )

        fireEvent.change(input, { target: { value: 'New task' } })
        fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

        expect(input).toHaveValue('')
    })

    test('calls onCancel when cancel button is clicked', () => {
        const onCancel = jest.fn()

        render(<AddTaskForm onAdd={jest.fn()} onCancel={onCancel} />)

        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

        expect(onCancel).toHaveBeenCalledTimes(1)
    })
})
