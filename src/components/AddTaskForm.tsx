import { useState } from 'react'
import type { FormEvent } from 'react'
import './AddTaskForm.css'

// Типы данных, которые компонент получает от родителя
interface AddTaskFormProps {
    onAdd: (title: string) => void
    onCancel: () => void
}

function AddTaskForm({ onAdd, onCancel }: AddTaskFormProps) {
    // Состояние хранит текст, введённый пользователем
    const [title, setTitle] = useState('')

    // Обработчик отправки формы
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        // Удаляем пробелы в начале и конце введённого текста
        const trimmedTitle = title.trim()

        // Не добавляем задачу, если поле пустое
        if (!trimmedTitle) {
            return
        }

        // Передаём название новой задачи родительскому компоненту
        onAdd(trimmedTitle)

        // Очищаем поле ввода после добавления задачи
        setTitle('')
    }

    return (
        <form className="add-task-form" onSubmit={handleSubmit}>
            {/* Поле для ввода названия новой задачи */}
            <textarea
                className="add-task-form__input"
                placeholder="Enter a title for this card..."
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                autoFocus
            />

            {/* Кнопки подтверждения и отмены */}
            <div className="add-task-form__actions">
                <button className="add-task-form__submit" type="submit">
                    Submit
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
