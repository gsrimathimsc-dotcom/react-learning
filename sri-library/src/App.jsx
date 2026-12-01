import { lazy, Suspense } from 'react';
import { useLibrary } from './context/LibraryContext.jsx';
import Login from './components/Login.jsx';
import Header from './components/Header.jsx';

const ReaderDashboard = lazy(() => import('./components/ReaderDashboard.jsx'));
const LibrarianDashboard = lazy(() => import('./components/LibrarianDashboard.jsx'));

export default function App() {
  const { user } = useLibrary();

  if (!user) return <Login />;

  return (
    <>
      <Header />
      <main className="container">
        <Suspense fallback={<p>Loading...</p>}>
          {user.role === 'librarian' ? <LibrarianDashboard /> : <ReaderDashboard />}
        </Suspense>
      </main>
    </>
  );
}
