import './TodoItem.css';

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const createdDate = new Date(todo.createdAt).toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button
        className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo)}
        aria-label="toggle completion"
      >
        {todo.completed && <span className="checkmark">✓</span>}
      </button>

      <div className="todo-content">
        <p className="todo-title">{todo.title}</p>
        {todo.description && (
          <p className="todo-desc">{todo.description}</p>
        )}
        <span className="todo-date">🕐 {createdDate}</span>
      </div>

      <div className="todo-actions">
        <button
          className="action-btn edit-btn"
          onClick={() => onEdit(todo)}
          title="แก้ไข"
        >
          ✏️
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(todo.id)}
          title="ลบ"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
