import React, { useRef, useState } from "react";

const App = () => {
  let num1 = useRef();
  let num2 = useRef();

  let [result, setResult] = useState(0);

  let addition = () => {
    let n1 = num1.current.value;
    let n2 = num2.current.value;
    setResult(parseFloat(n1) + parseFloat(n2));
  };
  let subtraction = () => {
    let n1 = num1.current.value;
    let n2 = num2.current.value;
    setResult(parseFloat(n1) - parseFloat(n2));
  };
  let multiplication = () => {
    let n1 = num1.current.value;
    let n2 = num2.current.value;
    setResult(parseFloat(n1) * parseFloat(n2));
  };
  let division = () => {
    let n1 = num1.current.value;
    let n2 = num2.current.value;
    setResult(parseFloat(n1) / parseFloat(n2));
  };
  let modulus = () => {
    let n1 = num1.current.value;
    let n2 = num2.current.value;
    setResult(parseFloat(n1) % parseFloat(n2));
  };
  return (
    <div className="screenParent">
      <div className="cardParent">
        <h1>Calculator - Uncontrolled Way</h1>
        <div className="resultParent">
          Result: <span>{result}</span>
        </div>
        <div className="number1">
          <p>Enter number 1: </p>
          <input type="number" ref={num1} />
        </div>
        <div className="number2">
          <p>Enter number 2: </p>
          <input type="number" ref={num2} />
        </div>

        <div className="">
          <button onClick={addition}>+</button>
          <button onClick={subtraction}>-</button>
          <button onClick={multiplication}>*</button>
          <button onClick={division}>/</button>
          <button onClick={modulus}>%</button>
        </div>
      </div>
    </div>
  );
};

export default App;
