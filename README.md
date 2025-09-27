# React Assignment: useState, Components, Props & Conditional Rendering

This project demonstrates the implementation of React concepts including useState hook, components, props, and conditional rendering through two main components.

## 🚀 Features

### Question 1: Counter App
- **useState Hook**: Manages the counter state
- **Increment/Decrement Buttons**: Interactive counter controls
- **Reset Functionality**: Reset counter to zero
- **Conditional Rendering**: Shows warning when count goes below 0
- **Responsive Design**: Works on all device sizes

### Question 2: User Greeting Component
- **Props Handling**: Accepts optional `name` prop
- **Conditional Rendering**: Displays different messages based on prop presence
- **Interactive Demo**: Input field to test the component
- **Example Usage**: Shows both with and without name prop

## 📁 Project Structure

```
src/
├── components/
│   ├── CounterApp.js      # Counter component with useState
│   └── Greeting.js        # Greeting component with props
├── App.js                 # Main app component
├── App.css               # App-specific styles
├── index.js              # React entry point
└── index.css             # Global styles
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📋 Assignment Requirements

### ✅ Question 1: Counter App
- [x] Button to increment the counter
- [x] Button to decrement the counter  
- [x] Display the current count
- [x] Show "Counter cannot be negative!" when count < 0
- [x] Uses useState to manage count
- [x] Uses conditional rendering for warning message

### ✅ Question 2: User Greeting Component
- [x] Component called `Greeting` that accepts a `name` prop
- [x] Displays "Hello, {name}!" when name is passed
- [x] Displays "Hello, Guest!" when no name is passed
- [x] Example usage provided:
  - `<Greeting name="Alice" />` → "Hello, Alice!"
  - `<Greeting />` → "Hello, Guest!"

## 🎯 Key React Concepts Demonstrated

### useState Hook
```javascript
const [count, setCount] = useState(0);
```

### Conditional Rendering
```javascript
{count < 0 && (
  <div className="warning">
    ⚠️ Counter cannot be negative!
  </div>
)}
```

### Props and Conditional Rendering
```javascript
const Greeting = ({ name }) => {
  return (
    <div>
      {name ? `Hello, ${name}!` : 'Hello, Guest!'}
    </div>
  );
};
```

## 🎨 Styling Features

- **Modern UI**: Clean, professional design with gradients and shadows
- **Responsive**: Mobile-friendly layout
- **Interactive Elements**: Hover effects and animations
- **Accessibility**: Proper contrast and focus states
- **Visual Feedback**: Warning animations and button states

## 🧪 Testing the Components

### Counter App
1. Click the "Increment (+)" button to increase the count
2. Click the "Decrement (-)" button to decrease the count
3. Try to go below 0 to see the warning message
4. Use the "Reset" button to return to 0

### Greeting Component
1. Enter a name in the input field to see personalized greeting
2. Clear the input to see the "Guest" greeting
3. Observe the example usage demonstrations

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes

## 🚀 Deployment

To build for production:
```bash
npm run build
```

The build artifacts will be stored in the `build/` directory.

## 📝 Assignment Submission

This project fulfills all the requirements for the React assignment:

1. **Counter App** with useState and conditional rendering ✅
2. **Greeting Component** with props and conditional rendering ✅
3. **Clean, organized code structure** ✅
4. **Modern, responsive UI** ✅
5. **GitHub repository with complete code** ✅

## 🎓 Learning Outcomes

After completing this assignment, you will understand:
- How to use the `useState` hook for state management
- How to create reusable components with props
- How to implement conditional rendering in React
- How to structure a React application
- How to style React components effectively

---

**All the best! 🚀**
