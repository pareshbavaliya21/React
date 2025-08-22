import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

//Fragments
// function App() {
//   return (
//     <>
//       <ul class="list-group">
//         <li class="list-group-item active" aria-current="true">
//           Healty Food
//         </li>
//         <li class="list-group-item">Green Vegitable</li>
//         <li class="list-group-item">Fruits</li>
//         <li class="list-group-item">Salad</li>
//         <li class="list-group-item">Milk</li>
//       </ul>
//     </>
//   );
// }

//map Method
// function App() {
//   let fooditem = [
//     "Green Vegitable",
//     "Fruits",
//     "Salad",
//     "Milk",
//     "Ghee",
//     "Honey",
//   ];
//   return (
//     <>
//       <ul className="list-group">
//         <li className="list-group-item active" aria-current="true">
//           Healty Food
//         </li>
//         {fooditem.map((item) => (
//           <li key={item} className="list-group-item">
//             {item}
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }

//Conditional Rendering
function App() {
  let fooditem = [
    "Green Vegitable",
    "Fruits",
    "Salad",
    "Milk",
    "Ghee",
    "Honey",
  ];

  // let fooditem = [];

  //if-else condition
  // if (fooditem.length === 0) {
  //   return <h3>I am Hungry</h3>;
  // }

  //Ternary Oprators
  //let empty = fooditem.length === 0 ? <h3>I am Hungry</h3> : null;
  return (
    <>
      <ul className="list-group">
        <li className="list-group-item active" aria-current="true">
          Healty Food
        </li>
        {fooditem.length === 0 && <h3>I am still Hungry</h3>}
        {fooditem.map((item) => (
          <li key={item} className="list-group-item">
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
