import { useRef, useState, useEffect } from 'react';
import { USERS } from '../data.js';
import { useLibrary } from '../context/LibraryContext.jsx';

export default function Login() {
  const { login } = useLibrary();
  const [selected, setSelected] = useState('');
  const [error, setError] = useState('');
  const selectRef = useRef(null);

  useEffect(() => {
    selectRef.current?.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!selected) {
      setError('Please select a user from the list.');
      return;
    }
    login(selected);
  }

  return (
    <div className="login-wrap">
      <form className="card login" onSubmit={handleSubmit}>
        <h1>📚 Sri Library</h1>
        <p className="muted">Select who you are, then login.</p>

        <label htmlFor="user">Login as</label>
        <select
          id="user"
          ref={selectRef}
          value={selected}
          onChange={(e) => {
            setSelected(e.target.value);
            setError('');
          }}
        >
          <option value="">-- Select user --</option>
          {USERS.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>

        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn primary">Login</button>
      </form>
    </div>
  );
}
