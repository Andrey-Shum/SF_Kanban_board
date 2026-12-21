import { useState } from 'react'
import type { FormEvent } from 'react'
import './AddTaskForm.css'

interface AddTaskFormProps {
    onAdd: (title: string) => void
    onCancel: () => void
}

function AddTaskForm({ onAdd, onCancel }: AddTaskFormProps) {
    const [title, setTitle] = useState('')

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const trimmedTitle = title.trim()

        if (!trimmedTitle) {
            return
        }

        onAdd(trimmedTitle)
        setTitle('')
    }

    return (
        <form className="add-task-form" onSubmit={handleSubmit}>
            <textarea
                className="add-task-form__input"
                placeholder="Enter a title for this card..."
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                autoFocus
            />

            <div className="add-task-form__actions">
                <button className="add-task-form__submit" type="submit">
                    Add card
                </button>

                <button
                    className="add-task-form__cancel"
                    type="button"
                    onClick={onCancel}
                    aria-label="Cancel"
                >
                    ×
                </button>
            </div>
        </form>
    )
}

export default AddTaskForm
