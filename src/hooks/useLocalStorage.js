import { useState } from "react";

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });

  function setValue(value) {
    setStoredValue(value);
    window.localStorage.setItem(key, JSON.stringify(value));
  }

  function removeValue() {
    setStoredValue(initialValue);
    window.localStorage.removeItem(key);
  }

  return [storedValue, setValue, removeValue];
}

export default useLocalStorage;
