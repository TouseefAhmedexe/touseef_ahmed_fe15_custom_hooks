import useToggle from "../hooks/useToggle";

function ToggleDemo() {
  const [isOn, toggle] = useToggle(false);
  const [menuOpen, toggleMenu] = useToggle(false);

  return (
    <div>
      <h2>useToggle</h2>
      <p>Toggles a boolean value between true and false.</p>

      <div>
        <button onClick={toggle}>{isOn ? "Turn Off" : "Turn On"}</button>
        <span>Light is {isOn ? "ON" : "OFF"}</span>
      </div>

      <div>
        <button onClick={toggleMenu}>{menuOpen ? "Close Menu" : "Open Menu"}</button>
        {menuOpen && (
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        )}
      </div>
    </div>
  );
}

export default ToggleDemo;
