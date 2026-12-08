import { useState } from "react";
import usePrevious from "../hooks/usePrevious";

function PreviousDemo() {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <div>
      <h2>usePrevious</h2>
      <p>Tracks the value from the previous render using a ref.</p>
      <p>Current count: {count}</p>
      <p>Previous count: {previousCount !== undefined ? previousCount : "none"}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <button onClick={() => setCount((c) => c - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default PreviousDemo;
