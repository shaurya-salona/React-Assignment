import React from 'react';

const Greeting = ({ name }) => {
  return (
    <div className="greeting-container">
      <h3>User Greeting Component</h3>
      <div className="greeting-display">
        {/* Conditional rendering based on name prop */}
        {name ? `Hello, ${name}!` : 'Hello, Guest!'}
      </div>
    </div>
  );
};

export default Greeting;
