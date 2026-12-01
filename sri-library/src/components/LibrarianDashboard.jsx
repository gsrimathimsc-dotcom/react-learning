import { useMemo } from 'react';
import { useLibrary } from '../context/LibraryContext.jsx';
import { BOOKS, READERS, USERS } from '../data.js';
import StatusBadge from './StatusBadge.jsx';

const nameOf = (id) => USERS.find((u) => u.id === id)?.name ?? id;
const titleOf = (id) => BOOKS.find((b) => b.id === id)?.title ?? id;

export default function LibrarianDashboard() {
  const { bookStatus, loans, reset } = useLibrary();

  const totals = useMemo(() => {
    const copies = BOOKS.reduce((n, b) => n + b.copies, 0);
    const out = loans.filter((l) => !l.returnedAt).length;
    return { copies, out, inStock: copies - out, returned: loans.length - out };
  }, [loans]);

  return (
    <>
      <div className="stats">
        <Stat label="Total copies" value={totals.copies} />
        <Stat label="In stock" value={totals.inStock} />
        <Stat label="Being read" value={totals.out} />
        <Stat label="Returned" value={totals.returned} />
      </div>

      <h3>Books &amp; Stock</h3>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>Book</th><th>Copies</th><th>In stock</th><th>Status</th><th>Held by</th></tr>
          </thead>
          <tbody>
            {bookStatus.map((b) => (
              <tr key={b.id}>
                <td>{b.title}</td>
                <td>{b.copies}</td>
                <td>{b.inStock}</td>
                <td><StatusBadge inStock={b.inStock} total={b.copies} /></td>
                <td>{b.holders.length ? b.holders.map(nameOf).join(', ') : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Readers</h3>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>Reader</th><th>Currently reading</th><th>Returned</th></tr>
          </thead>
          <tbody>
            {READERS.map((r) => {
              const mine = loans.filter((l) => l.readerId === r.id);
              const reading = mine.filter((l) => !l.returnedAt).map((l) => titleOf(l.bookId));
              const returned = mine.filter((l) => l.returnedAt).map((l) => titleOf(l.bookId));
              return (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{reading.length ? reading.join(', ') : '-'}</td>
                  <td>{returned.length ? returned.join(', ') : '-'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h3>Loan History</h3>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>Reader</th><th>Book</th><th>Borrowed</th><th>Status</th></tr>
          </thead>
          <tbody>
            {[...loans].reverse().map((l) => (
              <tr key={l.id}>
                <td>{nameOf(l.readerId)}</td>
                <td>{titleOf(l.bookId)}</td>
                <td>{l.borrowedAt}</td>
                <td>
                  {l.returnedAt ? (
                    <span className="status ok">Returned {l.returnedAt}</span>
                  ) : (
                    <span className="status bad">Reading</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="btn" onClick={reset}>Reset demo data</button>
    </>
  );
}

function Stat({ label, value }) {
  return (
    <div className="card stat">
      <div className="stat-value">{value}</div>
      <div className="muted">{label}</div>
    </div>
  );
}
