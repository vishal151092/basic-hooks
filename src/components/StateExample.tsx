import { useState } from 'react';

// Example component showing how useState tracks local component state.
export default function StateExample() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');


    setTimeout(() => {      setName('Alice');
    }, 2000);
  return (
    <div className="example-card">
      <h2>useState Example</h2>
      <p>State is stored in the component and updates trigger a rerender.</p>
      <p>Count: {count}</p>
      <button type="button" onClick={() => setCount((prev) => prev + 1)}>
        Increment
      </button>
<input
        type="text"
        placeholder="Enter your name"
        value={name} 
        onChange={(e) => setName(e.target.value)}
      />

Name: {name}
    </div>
  );
}
