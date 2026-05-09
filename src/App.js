import { useState } from "react";
import "./App.css";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setExpression("");
      setResult("");
      return;
    }

    if (value === "=") {
      if (!expression.trim()) {
        setResult("Error");
        return;
      }

      try {
        // eslint-disable-next-line no-new-func
        const evalResult = Function(
          '"use strict";return (' + expression + ")",
        )();
        setResult(
          evalResult === Infinity || evalResult === -Infinity
            ? "Infinity"
            : evalResult,
        );
      } catch (error) {
        setResult("Error");
      }
      return;
    }

    setExpression((prev) => prev + value);
  };

  return (
    <div className="calculator">
      <h1>React Calculator</h1>

      <div className="display-container">
        <input type="text" value={expression} readOnly />
        <div className="result">{result}</div>
      </div>

      <div className="buttons">
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button className="op" onClick={() => handleClick("+")}>
          +
        </button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button className="op" onClick={() => handleClick("-")}>
          -
        </button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button className="op" onClick={() => handleClick("*")}>
          *
        </button>

        <button className="clear" onClick={() => handleClick("C")}>
          C
        </button>
        <button onClick={() => handleClick("0")}>0</button>
        <button className="equals" onClick={() => handleClick("=")}>
          =
        </button>
        <button className="op" onClick={() => handleClick("/")}>
          /
        </button>
      </div>
    </div>
  );
}

export default App;
