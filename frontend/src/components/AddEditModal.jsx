import { useState, useEffect } from 'react';
import './AddEditModal.css';

export default function AddEditModal({ todo, onClose, onSave }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    completed: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (todo) {
      setForm({
        title: todo.title || '',
        description: todo.description || '',
        completed: todo.completed || false,
      });
    }
  }, [todo]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('กรุณากรอกชื่อ Todo');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setError(err.message || 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{todo ? '✏️ แก้ไข Todo' : '➕ เพิ่ม Todo ใหม่'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="title">ชื่อ Todo <span className="required">*</span></label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="เช่น ซื้อของ, เขียนโค้ด..."
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">รายละเอียด</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="รายละเอียดเพิ่มเติม (ไม่บังคับ)"
              rows={3}
            />
          </div>

          {todo && (
            <div className="form-group form-toggle">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  name="completed"
                  checked={form.completed}
                  onChange={handleChange}
                />
                <span className="toggle-switch"></span>
                <span className="toggle-text">
                  {form.completed ? '✅ เสร็จสิ้นแล้ว' : '🕐 ยังไม่เสร็จ'}
                </span>
              </label>
            </div>
          )}

          {error && <div className="form-error">⚠️ {error}</div>}

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              ยกเลิก
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '⏳ กำลังบันทึก...' : todo ? '💾 บันทึก' : '➕ เพิ่ม'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
