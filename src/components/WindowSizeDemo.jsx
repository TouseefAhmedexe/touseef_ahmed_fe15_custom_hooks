import useWindowSize from "../hooks/useWindowSize";

function WindowSizeDemo() {
  const { width, height } = useWindowSize();

  return (
    <div>
      <h2>useWindowSize</h2>
      <p>Tracks the browser window dimensions and updates whenever the window is resized.</p>
      <p>Width: {width}px</p>
      <p>Height: {height}px</p>
    </div>
  );
}

export default WindowSizeDemo;
