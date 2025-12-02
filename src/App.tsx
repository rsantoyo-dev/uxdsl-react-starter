import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { UXDSLLogo } from "./UXDSLLogo";
import "./App.uxdsl";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="logo-container">
        <div className="logo-row">
          <div className="logo-name">
            <a
              href="https://uxdsl.vercel.app/docs/home"
              target="_blank"
              rel="noreferrer"
            >
              <UXDSLLogo className="logo uxdsl" />
            </a>
            <h4>UXDSL</h4>
          </div>

          <div className="logo-name">
            <a href="https://vite.dev" target="_blank" rel="noreferrer">
              <img src={viteLogo} className="logo" alt="Vite logo" />
            </a>
            <h4>Vite</h4>
          </div>

          <div className="logo-name">
            <a href="https://react.dev" target="_blank" rel="noreferrer">
              <img src={reactLogo} className="logo react" alt="React logo" />
            </a>
            <h4>React</h4>
          </div>
        </div>
      </div>
      <div className="card" onClick={() => alert("Card Clicked!")}>
        {" "}
        {/* Added onClick for card hovered */}
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and <code>src/App.uxdsl</code> and save
          to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the UXDSL, Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
