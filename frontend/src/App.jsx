import { useState, useEffect, useCallback } from 'react';
import { todoService } from './services/todoService';
import TodoItem from './components/TodoItem';
import AddEditModal from './components/AddEditModal';
import './App.css';

const FILTERS = [
  { label: 'ทั้งหมด', value: 'all' },
  { label: 'ยังไม่เสร็จ', value: 'active' },
  { label: 'เสร็จแล้ว', value: 'completed' },
];

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editTodo, setEditTodo] = useState(null);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      let data;
      if (filter === 'all') data = await todoService.getAll();
      else if (filter === 'active') data = await todoService.getByStatus(false);
      else data = await todoService.getByStatus(true);
      setTodos(data);
    } catch (err) {
      setError('ไม่สามารถโหลดข้อมูลได้ กรุณาตรวจสอบ server');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleCreate = async (formData) => {
    await todoService.create({ ...formData, completed: false });
    await fetchTodos();
  };

  const handleUpdate = async (formData) => {
    await todoService.update(editTodo.id, formData);
    await fetchTodos();
  };

  const handleToggle = async (todo) => {
    await todoService.update(todo.id, {
      title: todo.title,
      description: todo.description,
      completed: !todo.completed,
    });
    await fetchTodos();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('ต้องการลบ Todo นี้ใช่ไหม?')) return;
    await todoService.delete(id);
    await fetchTodos();
  };

  const openEditModal = (todo) => {
    setEditTodo(todo);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditTodo(null);
  };

  const counts = {
    all: todos.length,
    active: filter === 'all' ? todos.filter((t) => !t.completed).length : null,
    completed: filter === 'all' ? todos.filter((t) => t.completed).length : null,
  };

  return (
    <div className="app">
      {/* Background blobs */}
      <div className="bg-blob blob1" />
      <div className="bg-blob blob2" />
      <div className="bg-blob blob3" />

      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <div className="logo">✅</div>
            <div>
              <h1 className="app-title">Todo List</h1>
              <p className="app-subtitle">จัดการงานของคุณง่ายๆ</p>
            </div>
          </div>
          <button
            className="btn-add"
            onClick={() => setShowModal(true)}
            id="btn-add-todo"
          >
            <span className="btn-add-icon">＋</span>
            เพิ่ม Todo
          </button>
        </header>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-num">{todos.length}</span>
            <span className="stat-label">รายการ</span>
          </div>
          <div className="stat-card active-stat">
            <span className="stat-num">
              {todos.filter((t) => !t.completed).length}
            </span>
            <span className="stat-label">ค้างอยู่</span>
          </div>
          <div className="stat-card done-stat">
            <span className="stat-num">
              {todos.filter((t) => t.completed).length}
            </span>
            <span className="stat-label">เสร็จแล้ว</span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              className={`filter-tab ${filter === f.value ? 'active' : ''}`}
              onClick={() => setFilter(f.value)}
              id={`filter-${f.value}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="todo-section">
          {loading && (
            <div className="loading">
              <div className="spinner" />
              <span>กำลังโหลด...</span>
            </div>
          )}

          {error && (
            <div className="error-banner">
              ⚠️ {error}
              <button onClick={fetchTodos} className="retry-btn">ลองใหม่</button>
            </div>
          )}

          {!loading && !error && todos.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <p className="empty-title">ยังไม่มีรายการ</p>
              <p className="empty-desc">กดปุ่ม "เพิ่ม Todo" เพื่อเริ่มต้น</p>
            </div>
          )}

          {!loading && !error && todos.length > 0 && (
            <div className="todo-list" id="todo-list">
              {todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggle}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <AddEditModal
          todo={editTodo}
          onClose={closeModal}
          onSave={editTodo ? handleUpdate : handleCreate}
        />
      )}
    </div>
  );
}
