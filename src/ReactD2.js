// import React, { Component } from 'react';


// class ReactD2 extends Component {
//   constructor(props) {
//     super(props);
//     this.state = { count: 0 };
//   }

//   // Runs after the component is added to the page
//   componentDidMount() {
//     // You can fetch data or start timers here
//     console.log('Component mounted');
//   }

//   // Runs after every update (like setState)
//   componentDidUpdate() {
//     console.log('Component updated');
//   }

//   // Runs just before the component is removed
//   componentWillUnmount() {
//     console.log('Component will unmount');
//   }

//   increment = () => {
//     this.setState({ count: this.state.count + 1 });
//   };

//   render() {
//     return (
//       <div style={{border: '1px solid #888', padding: '1rem', margin: '1rem 0'}}>
//         <h2>Class Component Lifecycle </h2>
//         <p>This is a simple example to show the main lifecycle methods in a class component.</p>
//         <p>Count: {this.state.count}</p>
//         <button onClick={this.increment}>Increment</button>
//         <ul>
//           <li><b>componentDidMount</b>: Runs after component is added</li>
//           <li><b>componentDidUpdate</b>: Runs after every update</li>
//           <li><b>componentWillUnmount</b>: Runs before component is removed</li>
//         </ul>
//       </div>
//     );
//   }
// }


// export default ReactD2;

//////////////////////// Assignmnet ////////////////////////////////

import React, { useState } from "react";

function App() {
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e) => {
    setInputValue(e.target.value); // update state with input value
  };

  return (
    <div style={{ padding: "20px" }}>
      <input 
        type="text" 
        placeholder="Type something..." 
        value={inputValue} 
        onChange={handleChange} 
      />
      <p>You typed: {inputValue}</p>
    </div>
  );
}

export default App;