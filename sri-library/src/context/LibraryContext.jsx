import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import { BOOKS, INITIAL_LOANS, USERS } from '../data.js';
import useLocalStorage from '../hooks/useLocalStorage.js';

const LibraryContext = createContext(null);

const today = () => new Date().toISOString().slice(0, 10);

function loansReducer(loans, action) {
  switch (action.type) {
    case 'BORROW':
      return [
        ...loans,
        {
          id: Math.max(0, ...loans.map((l) => l.id)) + 1,
          bookId: action.bookId,
          readerId: action.readerId,
          borrowedAt: today(),
          returnedAt: null,
        },
      ];
    case 'RETURN':
      return loans.map((l) => (l.id === action.loanId ? { ...l, returnedAt: today() } : l));
    case 'RESET':
      return INITIAL_LOANS;
    default:
      return loans;
  }
}

export function LibraryProvider({ children }) {
  const [userId, setUserId] = useLocalStorage('sri-library-user', null);
  const [savedLoans, setSavedLoans] = useLocalStorage('sri-library-loans', INITIAL_LOANS);
  const [loans, dispatch] = useReducer(loansReducer, savedLoans);

  const act = useCallback(
    (action) => {
      const next = loansReducer(loans, action);
      dispatch(action);
      setSavedLoans(next);
    },
    [loans, setSavedLoans]
  );

  const user = USERS.find((u) => u.id === userId) ?? null;

  const bookStatus = useMemo(
    () =>
      BOOKS.map((book) => {
        const active = loans.filter((l) => l.bookId === book.id && !l.returnedAt);
        return {
          ...book,
          holders: active.map((l) => l.readerId),
          inStock: book.copies - active.length,
        };
      }),
    [loans]
  );

  const value = {
    user,
    loans,
    bookStatus,
    login: setUserId,
    logout: () => setUserId(null),
    borrow: (bookId, readerId) => act({ type: 'BORROW', bookId, readerId }),
    giveBack: (loanId) => act({ type: 'RETURN', loanId }),
    reset: () => act({ type: 'RESET' }),
  };

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used inside LibraryProvider');
  return ctx;
}
