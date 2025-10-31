import React, { useState } from "react";
import "./calculator.css";

function Calculator() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleCalculate = () => {
    try {
      const result = Function("return " + input)();
      const expression = `${input} = ${result}`;
      
      setInput(result.toString());
      setHistory((prevHistory) => [expression, ...prevHistory]);
    } catch (error) {
      setInput("Error");
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleHistoryClick = (item) => {
    const parts = item.split(" = ");
    if (parts[1]) setInput(parts[1]);
  };

  return (
  <div className="parent">
      <div className="calculator-app">
      <div className="calculator-container">
        <div className="calculator-main">
          <div className="calculator-header">
            <h1>React Calculator</h1>
            <div className="calculator-display">
              <input 
                type="text" 
                value={input} 
                readOnly 
                placeholder="0"
                className="display-input"
              />
            </div>
          </div>

          <div className="calculator-buttons">
            <div className="button-row">
              <button className="btn btn-clear" onClick={handleClear}>C</button>
              <button className="btn btn-clear" onClick={handleBackspace}>⌫</button>
              <button className="btn btn-operator" onClick={() => handleClick("/")}>÷</button>
              <button className="btn btn-operator" onClick={() => handleClick("*")}>×</button>
            </div>

            <div className="button-row">
              <button className="btn btn-number" onClick={() => handleClick("7")}>7</button>
              <button className="btn btn-number" onClick={() => handleClick("8")}>8</button>
              <button className="btn btn-number" onClick={() => handleClick("9")}>9</button>
              <button className="btn btn-operator" onClick={() => handleClick("-")}>−</button>
            </div>

            <div className="button-row">
              <button className="btn btn-number" onClick={() => handleClick("4")}>4</button>
              <button className="btn btn-number" onClick={() => handleClick("5")}>5</button>
              <button className="btn btn-number" onClick={() => handleClick("6")}>6</button>
              <button className="btn btn-operator" onClick={() => handleClick("+")}>+</button>
            </div>

            <div className="button-row">
              <button className="btn btn-number" onClick={() => handleClick("1")}>1</button>
              <button className="btn btn-number" onClick={() => handleClick("2")}>2</button>
              <button className="btn btn-number" onClick={() => handleClick("3")}>3</button>
              <button className="btn btn-equals" onClick={handleCalculate}>=</button>
            </div>

            <div className="button-row">
              <button className="btn btn-number zero" onClick={() => handleClick("0")}>0</button>
              <button className="btn btn-number" onClick={() => handleClick(".")}>.</button>
            </div>
          </div>
        </div>

        {history.length > 0 && (
          <div className="calculator-history">
            <div className="history-header">
              <h3>Calculation History</h3>
              <button onClick={handleClearHistory} className="btn-clear-history">
                Clear All
              </button>
            </div>
            <div className="history-list">
              {history.map((item, index) => (
                <div 
                  key={index} 
                  className="history-item"
                  onClick={() => handleHistoryClick(item)}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
  );
}

export default Calculator;