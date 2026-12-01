import { useState } from 'react';
import { useLibrary } from '../context/LibraryContext.jsx';
import { USERS } from '../data.js';
import StatusBadge from './StatusBadge.jsx';

const nameOf = (id) => USERS.find((u) => u.id === id)?.name ?? id;

export default function ReaderDashboard() {
  const { user, bookStatus, loans, borrow, giveBack } = useLibrary();
  const [selectedId, setSelectedId] = useState(null);

  const myLoans = loans.filter((l) => l.readerId === user.id && !l.returnedAt);
  const selected = bookStatus.find((b) => b.id === selectedId);
  const myLoanOfSelected = selected && myLoans.find((l) => l.bookId === selected.id);

  return (
    <div className="two-col">
      <section>
        <h3>All Books</h3>
        <ul className="list">
          {bookStatus.map((b) => (
            <li
              key={b.id}
              className={`card book ${b.id === selectedId ? 'active' : ''}`}
              onClick={() => setSelectedId(b.id)}
            >
              <div>
                <strong>{b.title}</strong>
                <div className="muted">{b.author}</div>
              </div>
              <StatusBadge inStock={b.inStock} total={b.copies} />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Book Details</h3>
        {!selected ? (
          <div className="card muted">Click a book to see its status.</div>
        ) : (
          <div className="card">
            <h3>{selected.title}</h3>
            <p className="muted">{selected.author}</p>
            <p>
              <StatusBadge inStock={selected.inStock} total={selected.copies} />
            </p>
            <p>
              <b>Currently with:</b>{' '}
              {selected.holders.length ? selected.holders.map(nameOf).join(', ') : 'Nobody - on the shelf'}
            </p>

            {myLoanOfSelected ? (
              <button className="btn" onClick={() => giveBack(myLoanOfSelected.id)}>
                Return this book
              </button>
            ) : (
              <button
                className="btn primary"
                disabled={selected.inStock === 0}
                onClick={() => borrow(selected.id, user.id)}
              >
                {selected.inStock === 0 ? 'Not available' : 'Borrow this book'}
              </button>
            )}
          </div>
        )}

        <h3>My Books</h3>
        <div className="card">
          {myLoans.length === 0 ? (
            <span className="muted">You have no books right now.</span>
          ) : (
            <ul className="plain">
              {myLoans.map((l) => (
                <li key={l.id}>
                  {bookStatus.find((b) => b.id === l.bookId)?.title}
                  <span className="muted"> - since {l.borrowedAt}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
