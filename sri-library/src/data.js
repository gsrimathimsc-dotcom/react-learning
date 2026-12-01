export const USERS = [
  { id: 'librarian', name: 'Librarian', role: 'librarian' },
  { id: 'reader1', name: 'Reader 1', role: 'reader' },
  { id: 'reader2', name: 'Reader 2', role: 'reader' },
  { id: 'reader3', name: 'Reader 3', role: 'reader' },
  { id: 'reader4', name: 'Reader 4', role: 'reader' },
];

export const READERS = USERS.filter((u) => u.role === 'reader');

export const BOOKS = [
  { id: 'b1', title: 'C# in Depth (.NET)', author: 'Jon Skeet', copies: 1 },
  { id: 'b2', title: 'ASP.NET Core in Action', author: 'Andrew Lock', copies: 1 },
  { id: 'b3', title: 'Clean Code', author: 'Robert C. Martin', copies: 1 },
  { id: 'b4', title: 'Design Patterns', author: 'Erich Gamma et al.', copies: 1 },
  { id: 'b5', title: 'Entity Framework Core in Action', author: 'Jon P. Smith', copies: 1 },
];

export const INITIAL_LOANS = [
  { id: 1, bookId: 'b1', readerId: 'reader1', borrowedAt: '2026-11-25', returnedAt: null },
  { id: 2, bookId: 'b2', readerId: 'reader2', borrowedAt: '2026-11-27', returnedAt: null },
  { id: 3, bookId: 'b3', readerId: 'reader3', borrowedAt: '2026-11-20', returnedAt: '2026-11-28' },
];
