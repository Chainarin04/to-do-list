const BASE_URL = '/api/todos';

export const todoService = {
  // GET all todos
  async getAll() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error('Failed to fetch todos');
    return res.json();
  },

  // GET todos by status
  async getByStatus(completed) {
    const res = await fetch(`${BASE_URL}/status/${completed}`);
    if (!res.ok) throw new Error('Failed to fetch todos by status');
    return res.json();
  },

  // GET single todo
  async getById(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error('Failed to fetch todo');
    return res.json();
  },

  // POST create todo
  async create(data) {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create todo');
    return res.json();
  },

  // PUT update todo
  async update(id, data) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update todo');
    return res.json();
  },

  // DELETE todo
  async delete(id) {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete todo');
  },
};
