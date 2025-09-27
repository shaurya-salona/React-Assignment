import React, { useState } from 'react';

const CounterApp = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h3>Counter App</h3>
      <div className="count-display">
        {count}
      </div>
      
      <div className="button-group">
        <button className="btn btn-increment" onClick={increment}>
          Increment (+)
        </button>
        <button className="btn btn-decrement" onClick={decrement}>
          Decrement (-)
        </button>
        <button className="btn btn-reset" onClick={reset}>
          Reset
        </button>
      </div>

      {/* Conditional rendering for negative count warning */}
      {count < 0 && (
        <div className="warning">
          ⚠️ Counter cannot be negative!
        </div>
      )}
    </div>
  );
};

export default CounterApp;
