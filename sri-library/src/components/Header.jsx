import { useLibrary } from '../context/LibraryContext.jsx';

export default function Header() {
  const { user, logout } = useLibrary();
  return (
    <header className="header">
      <h2>📚 Sri Library</h2>
      <div className="header-right">
        <span className="badge">{user.name}</span>
        <button className="btn" onClick={logout}>Logout</button>
      </div>
    </header>
  );
}
