import { useEffect, useState } from 'react'

const emptyForm = { name: '', email: '', department: '', salary: '' }
const departments = ['HR', 'IT', 'Finance', 'Sales', 'Marketing', 'Operations']

export default function EmployeeForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    setForm(editing ? { ...editing, salary: String(editing.salary) } : emptyForm)
  }, [editing])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const ok = await onSave({ ...form, salary: Number(form.salary) || 0 })
    if (ok && !editing) setForm(emptyForm)
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editing ? `Edit Employee #${editing.id}` : 'Add New Employee'}</h2>

      <label>Name
        <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Anitha Kumar" />
      </label>

      <label>Email
        <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="name@example.com" />
      </label>

      <label>Department
        <select name="department" value={form.department} onChange={handleChange} required>
          <option value="">-- Select --</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </label>

      <label>Salary (₹)
        <input name="salary" type="number" min="0" step="0.01" value={form.salary} onChange={handleChange} required />
      </label>

      <div className="buttons">
        <button type="submit" className="btn primary">{editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" className="btn" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
