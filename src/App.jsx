import LocalStorageDemo from "./components/LocalStorageDemo";
import DebounceDemo from "./components/DebounceDemo";
import FetchDemo from "./components/FetchDemo";
import WindowSizeDemo from "./components/WindowSizeDemo";
import ToggleDemo from "./components/ToggleDemo";
import FormDemo from "./components/FormDemo";
import PreviousDemo from "./components/PreviousDemo";
import OutsideClickDemo from "./components/OutsideClickDemo";

function App() {
  return (
    <div>
      <h1>React Custom Hooks</h1>
      <LocalStorageDemo />
      <hr />
      <DebounceDemo />
      <hr />
      <FetchDemo />
      <hr />
      <WindowSizeDemo />
      <hr />
      <ToggleDemo />
      <hr />
      <FormDemo />
      <hr />
      <PreviousDemo />
      <hr />
      <OutsideClickDemo />
    </div>
  );
}

export default App;
