import React from "react";
import "./index.css";
import useCounter from "./hooks/useCounter";
import useToggle from "./hooks/useToggle";
import useLocalStorage from "./hooks/useLocalStorage";
import useFetch from "./hooks/useFetch";
import useInput from "./hooks/useInput";
import useDebounce from "./hooks/useDebounce";
import usePrevious from "./hooks/usePrevious";
import useHover from "./hooks/useHover";
import useTitle from "./hooks/useTitle";
import useTimeout from "./hooks/useTimeout";
import useClipboard from "./hooks/useClipboard";
import useMediaQuery from "./hooks/useMediaQuery";
import useOnlineStatus from "./hooks/useOnlineStatus";
import useGeolocation from "./hooks/useGeolocation";
import useTheme from "./hooks/useTheme";

export default function App() {
  const { count, increment, decrement, reset } = useCounter(0);
  const [isOpen, toggle] = useToggle();
  const [theme, setTheme] = useLocalStorage("theme", "dark");
  const { data, loading } = useFetch("https://jsonplaceholder.typicode.com/posts/1");
  const input = useInput("");
  const debounced = useDebounce(input.value, 500);
  const prev = usePrevious(count);
  const [hovered, ref] = useHover();
  useTitle("Custom Hooks Demo");
  useTimeout(() => console.log("Timeout executed"), 2000);
  const { copy } = useClipboard();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isOnline = useOnlineStatus();
  const location = useGeolocation();
  const { theme: mode, toggleTheme } = useTheme();

  return (
    <div className="app-container">
      <h1>🚀 Custom Hooks Showcase</h1>

      {/* Counter */}
      <div className="section">
        <h2>🔢 Counter Hook</h2>
        <p>Count: {count} (Prev: {prev ?? "N/A"})</p>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>Reset</button>
      </div>

      {/* Toggle */}
      <div className="section">
        <h2>🔀 Toggle Hook</h2>
        <p>Status: {isOpen ? "ON" : "OFF"}</p>
        <button onClick={toggle}>Toggle</button>
      </div>

      {/* Local Storage */}
      <div className="section">
        <h2>💾 Local Storage Hook</h2>
        <p>Theme saved: {theme}</p>
        <button onClick={() => setTheme("light")}>Light</button>
        <button onClick={() => setTheme("dark")}>Dark</button>
      </div>

      {/* Fetch */}
      <div className="section">
        <h2>🌐 Fetch Hook</h2>
        <p>{loading ? "Loading..." : JSON.stringify(data)}</p>
      </div>

      {/* Input + Debounce */}
      <div className="section">
        <h2>⌨️ Input + Debounce Hook</h2>
        <input {...input} placeholder="Type something..." />
        <p>Debounced: {debounced}</p>
      </div>

      {/* Hover */}
      <div className="section">
        <h2>🖱️ Hover Hook</h2>
        <div
          ref={ref}
          className={`hover-box ${hovered ? "hovered" : ""}`}
        >
          {hovered ? "Hovered!" : "Hover over me"}
        </div>
      </div>

      {/* Clipboard */}
      <div className="section">
        <h2>📋 Clipboard Hook</h2>
        <button onClick={() => copy("Hello World!")}>Copy "Hello World!"</button>
      </div>

      {/* Media Query */}
      <div className="section">
        <h2>📱 Media Query Hook</h2>
        <p>{isMobile ? "Mobile View" : "Desktop View"}</p>
      </div>

      {/* Online Status */}
      <div className="section">
        <h2>🌍 Online Status Hook</h2>
        <p>{isOnline ? "✅ Online" : "❌ Offline"}</p>
      </div>

      {/* Geolocation */}
      <div className="section">
        <h2>📍 Geolocation Hook</h2>
        <p>
          Latitude: {location.latitude ?? "N/A"}, Longitude:{" "}
          {location.longitude ?? "N/A"}
        </p>
      </div>

      {/* Theme */}
      <div className="section">
        <h2>🎨 Theme Hook</h2>
        <p>Current Theme: {mode}</p>
        <button onClick={toggleTheme}>Toggle Theme</button>
      </div>
    </div>
  );
}
