import { useRef, useState } from "react";
import useOutsideClick from "../hooks/useOutsideClick";

function OutsideClickDemo() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useOutsideClick(dropdownRef, () => setOpen(false));

  return (
    <div>
      <h2>useOutsideClick</h2>
      <p>Detects clicks outside a referenced element. Click outside the dropdown to close it.</p>

      <button onClick={() => setOpen((prev) => !prev)}>
        {open ? "Close Dropdown" : "Open Dropdown"}
      </button>

      {open && (
        <div ref={dropdownRef}>
          <ul>
            <li>Option 1</li>
            <li>Option 2</li>
            <li>Option 3</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default OutsideClickDemo;
