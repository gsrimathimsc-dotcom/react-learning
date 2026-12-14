export default function EmployeeList({ employees, loading, onEdit, onDelete }) {
  if (loading) return <p className="muted">Loading...</p>
  if (employees.length === 0) return <p className="muted">No employees found.</p>

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Email</th><th>Department</th><th className="right">Salary</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td>{emp.id}</td>
            <td>{emp.name}</td>
            <td>{emp.email}</td>
            <td><span className="tag">{emp.department}</span></td>
            <td className="right">₹{Number(emp.salary).toLocaleString('en-IN')}</td>
            <td>
              <button className="btn small" onClick={() => onEdit(emp)}>Edit</button>
              <button className="btn small danger" onClick={() => onDelete(emp)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
