import { useMemo, useState } from 'react';

// Example component showing useMemo for expensive value memoization.
export default function MemoExample() {
  const [count, setCount] = useState(0);

  const heavyValue = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < 3000000; i += 1) {
      sum += i;
    }
    return `${sum}-${count}`;
  }, [count]);

  return (
    <div className="example-card">
      <h2>useMemo Example</h2>
      <p>
        useMemo caches a computed result so it only recalculates when dependencies change.
      </p>
      <p>Computed value: {heavyValue}</p>
      <button type="button" onClick={() => setCount((prev) => prev + 1)}>
        Recompute with count {count}
      </button>
    </div>
  );
}
