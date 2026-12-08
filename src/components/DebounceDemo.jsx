import { useState } from "react";
import useDebounce from "../hooks/useDebounce";

function DebounceDemo() {
  const [input, setInput] = useState("");
  const debouncedInput = useDebounce(input, 500);

  return (
    <div>
      <h2>useDebounce</h2>
      <p>Delays updating the debounced value until 500ms after the user stops typing.</p>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type something..."
      />
      <p>Typed: {input}</p>
      <p>Debounced: {debouncedInput}</p>
    </div>
  );
}

export default DebounceDemo;
