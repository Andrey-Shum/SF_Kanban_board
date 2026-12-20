import './Column.css'

interface ColumnProps {
  title: string
}

function Column({ title }: ColumnProps) {
  return (
    <section className="column">
      <h3 className="column__title">{title}</h3>

      <div className="column__tasks">
        {/* Здесь будут располагаться карточки задач */}
      </div>
    </section>
  )
}

export default Column
