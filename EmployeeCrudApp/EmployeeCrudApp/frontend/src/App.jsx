import { useEffect, useState } from 'react'
import EmployeeForm from './components/EmployeeForm.jsx'
import EmployeeList from './components/EmployeeList.jsx'
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from './api.js'

export default function App() {
  const [employees, setEmployees] = useState([])
  const [editing, setEditing] = useState(null)  
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState(null)  

  const showMessage = (type, text) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 3000)
  }


  const loadEmployees = async (term = search) => {
    setLoading(true)
    try {
      setEmployees(await getEmployees(term))
    } catch (err) {
      showMessage('error', `Could not load employees. Is the API running? (${err.message})`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadEmployees('') }, [])

 
  const handleSave = async (employee) => {
    try {
      if (editing) {
        await updateEmployee(editing.id, employee)
        showMessage('success', 'Employee updated')
        setEditing(null)
      } else {
        await createEmployee(employee)
        showMessage('success', 'Employee added')
      }
      await loadEmployees()
      return true
    } catch (err) {
      showMessage('error', err.message)
      return false
    }
  }

 
  const handleDelete = async (emp) => {
    if (!window.confirm(`Delete ${emp.name}?`)) return
    try {
      await deleteEmployee(emp.id)
      if (editing?.id === emp.id) setEditing(null)
      showMessage('success', 'Employee deleted')
      await loadEmployees()
    } catch (err) {
      showMessage('error', err.message)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    loadEmployees(search)
  }

  return (
    <div className="container">
      <header>
        <h1>Employee Manager</h1>
        <p className="muted">React + ASP.NET Core Web API + PostgreSQL</p>
      </header>

      {message && <div className={`alert ${message.type}`}>{message.text}</div>}

      <div className="layout">
        <EmployeeForm editing={editing} onSave={handleSave} onCancel={() => setEditing(null)} />

        <section className="card">
          <form className="search" onSubmit={handleSearch}>
            <input placeholder="Search by name, email or department" value={search} onChange={(e) => setSearch(e.target.value)} />
            <button className="btn primary" type="submit">Search</button>
            <button className="btn" type="button" onClick={() => { setSearch(''); loadEmployees('') }}>Clear</button>
          </form>
          <EmployeeList employees={employees} loading={loading} onEdit={setEditing} onDelete={handleDelete} />
        </section>
      </div>
    </div>
  )
}
