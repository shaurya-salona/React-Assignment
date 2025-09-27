import React, { useState } from 'react';
import CounterApp from './components/CounterApp';
import Greeting from './components/Greeting';
import './App.css';

function App() {
  const [userName, setUserName] = useState('');

  return (
    <div className="container">
      <div className="header">
        <h1>React Assignment</h1>
        <p>useState, Components, Props & Conditional Rendering</p>
      </div>
      
      <div className="content">
        {/* Question 1: Counter App */}
        <div className="section">
          <h2>Question 1: Counter App</h2>
          <p>Practice useState for managing state and conditional rendering.</p>
          <CounterApp />
        </div>

        {/* Question 2: User Greeting Component */}
        <div className="section">
          <h2>Question 2: User Greeting Component</h2>
          <p>Practice props, components, and conditional rendering.</p>
          
          <div className="greeting-container">
            <h3>Interactive Greeting Demo</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter your name (optional)"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            
            {/* Example usage as specified in the assignment */}
            <div style={{ marginTop: '30px' }}>
              <h4>Example Usage:</h4>
              <div style={{ margin: '20px 0' }}>
                <strong>With name prop:</strong>
                <Greeting name="Alice" />
              </div>
              <div style={{ margin: '20px 0' }}>
                <strong>Without name prop:</strong>
                <Greeting />
              </div>
              <div style={{ margin: '20px 0' }}>
                <strong>Interactive (your input):</strong>
                <Greeting name={userName} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
