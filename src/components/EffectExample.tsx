import { useEffect, useState } from 'react';

// Example component showing how useEffect runs side effects after render.
export default function EffectExample() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeconds((value) => value + 1);
    }, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="example-card">
      <h2>useEffect Example</h2>
      <p>Effect sets up a timer and cleans it up when the component unmounts.</p>
      <p>Seconds since mounted: {seconds}</p>
    </div>
  );
}
