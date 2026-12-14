const API_URL = 'http://localhost:5123/api/employees'

async function handle(response) {
  if (response.ok) {
    return response.status === 204 ? null : response.json()
  }
  let message = `Request failed (${response.status})`
  try {
    const data = await response.json()
    if (data.message) message = data.message
    else if (data.errors) message = Object.values(data.errors).flat().join(' ')
  } catch { }
  throw new Error(message)
}

export const getEmployees = (search = '') =>
  fetch(`${API_URL}?search=${encodeURIComponent(search)}`).then(handle)

export const createEmployee = (employee) =>
  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employee)
  }).then(handle)

export const updateEmployee = (id, employee) =>
  fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...employee, id })
  }).then(handle)

export const deleteEmployee = (id) =>
  fetch(`${API_URL}/${id}`, { method: 'DELETE' }).then(handle)
