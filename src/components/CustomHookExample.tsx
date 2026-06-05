import { useToggle } from '../hooks/useToggle';

// Example component showing how a custom hook abstracts reusable logic.
export default function CustomHookExample() {
  const { value: isOn, toggle } = useToggle(false);

  return (
    <div className="example-card">
      <h2>Custom Hook Example</h2>
      <p>A custom hook encapsulates logic that can be reused across components.</p>
      <p>Toggle is {isOn ? 'ON' : 'OFF'}</p>
      <button type="button" onClick={toggle}>
        Toggle state
      </button>
    </div>
  );
}
