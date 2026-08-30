import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="counter-box">
        <h2>Counter App</h2>

        <h1>{count}</h1>

        <div className="buttons">
          <button className="minus" onClick={() => setCount(count - 1)}>
            -
          </button>

          <button className="plus" onClick={() => setCount(count + 1)}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;