# FE15 - React Custom Hooks and Code Reusability

## Task

This project is part of the Bloomrix internship frontend assessment series. The goal is to demonstrate how to extract reusable stateful logic into custom React Hooks, keeping components clean and logic shareable across the application.

The following 8 custom hooks are implemented, each with a dedicated demo component:

| Hook | Purpose |
|---|---|
| `useLocalStorage` | Store and retrieve a value from the browser's localStorage |
| `useDebounce` | Delay updating a value until the user stops changing it |
| `useFetch` | Fetch data from an API with loading and error handling |
| `useWindowSize` | Track live browser window width and height |
| `useToggle` | Toggle a boolean value between true and false |
| `useForm` | Manage form field values and run validation before submission |
| `usePrevious` | Access the value a state had on the previous render |
| `useOutsideClick` | Detect mouse clicks that happen outside a referenced element |

---

## Tech Stack

- React 19
- Vite 6
- JavaScript (ES6+)
- CSS

---

## Project Structure

```
touseef_ahmed_fe15_custom_hooks/
├── public/
├── src/
│   ├── components/
│   │   ├── LocalStorageDemo.jsx
│   │   ├── DebounceDemo.jsx
│   │   ├── FetchDemo.jsx
│   │   ├── WindowSizeDemo.jsx
│   │   ├── ToggleDemo.jsx
│   │   ├── FormDemo.jsx
│   │   ├── PreviousDemo.jsx
│   │   └── OutsideClickDemo.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useDebounce.js
│   │   ├── useFetch.js
│   │   ├── useWindowSize.js
│   │   ├── useToggle.js
│   │   ├── useForm.js
│   │   ├── usePrevious.js
│   │   └── useOutsideClick.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## How to Run

**1. Install dependencies**

```bash
npm install
```

**2. Start the development server**

```bash
npm run dev
```

**3. Open in browser**

```
http://localhost:5173
```

---

## Hook Details

### useLocalStorage
- **Parameters:** `key` (string), `initialValue` (any)
- **Returns:** `[storedValue, setValue, removeValue]`
- Reads from localStorage on mount. Writes back on every `setValue` call. `removeValue` clears the key and resets to `initialValue`.

### useDebounce
- **Parameters:** `value` (any), `delay` (number, milliseconds)
- **Returns:** `debouncedValue`
- Sets a timeout on every value change and clears the previous one. The returned value only updates after the delay has passed with no new changes.

### useFetch
- **Parameters:** `url` (string)
- **Returns:** `{ data, loading, error }`
- Fetches the URL inside a `useEffect`. Uses a `cancelled` flag to prevent state updates after the component unmounts. Re-fetches automatically when the URL changes.

### useWindowSize
- **Parameters:** none
- **Returns:** `{ width, height }`
- Attaches a `resize` event listener on mount and removes it on cleanup.

### useToggle
- **Parameters:** `initialValue` (boolean, default `false`)
- **Returns:** `[value, toggle]`
- `toggle` flips the current boolean using the functional form of `setState`.

### useForm
- **Parameters:** `initialValues` (object), `validate` (function, optional)
- **Returns:** `{ values, errors, handleChange, handleSubmit, resetForm }`
- `handleSubmit` runs the validate function and only calls `onSubmit` if the returned errors object is empty.

### usePrevious
- **Parameters:** `value` (any)
- **Returns:** previous value
- Stores the value in a `ref`. The `useEffect` that writes to the ref runs after the render, so `ref.current` always holds the value from the render before the current one.

### useOutsideClick
- **Parameters:** `ref` (React ref), `callback` (function)
- **Returns:** nothing
- Attaches a `mousedown` listener to `document`. Calls the callback when the click target is not inside `ref.current`. Removes the listener on cleanup.

---

## Author

Touseef Ahmed — Bloomrix Internship, FE15

