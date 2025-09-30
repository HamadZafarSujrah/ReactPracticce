import logo from './logo.svg';
import './App.css';
const name = ["Hamad", "Hadayat", "Zafar"];
const lastName = ["Zafar", "Niazi","Faheem"];
const fullName = firstName(name[0]) +" "+  secondName(lastName[0]);
// function displayName(name , secondName) {
//   return name + " " + secondName;
// }
function firstName(name) {
  return name;
}
function secondName(lastName) {
  return lastName;
}

function App() {
 
     return (
        <div>
          <h1>FunctionalComponet 1</h1>
          <h2>My name is {fullName} </h2>

        </div>
      )
    }



export default App;
