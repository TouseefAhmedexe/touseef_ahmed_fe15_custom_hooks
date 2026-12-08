import useLocalStorage from "../hooks/useLocalStorage";

function LocalStorageDemo() {
  const [name, setName, removeName] = useLocalStorage("username", "");

  return (
    <div>
      <h2>useLocalStorage</h2>
      <p>Stores and retrieves a value from localStorage. The value persists after a page refresh.</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button onClick={removeName}>Clear</button>
      <p>Stored value: {name || "nothing stored yet"}</p>
    </div>
  );
}

export default LocalStorageDemo;
