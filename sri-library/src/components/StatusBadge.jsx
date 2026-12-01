import { memo } from 'react';

function StatusBadge({ inStock, total }) {
  const cls = inStock > 0 ? 'ok' : 'bad';
  const text = inStock > 0 ? 'Available' : 'Not available';
  return <span className={`status ${cls}`}>{text}</span>;
}

export default memo(StatusBadge);
