import { useState } from 'react';
import '../styles/Counter.css';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-card">
      <h2>🔢 Counter</h2>

      <div className="count-display">{count}</div>

      <div className="button-row">
        <button className="btn btn-red"   onClick={() => setCount(count - 1)}>− Minus</button>
        <button className="btn btn-gray"  onClick={() => setCount(0)}>Reset</button>
        <button className="btn btn-green" onClick={() => setCount(count + 1)}>+ Plus</button>
      </div>
    </div>
  );
}