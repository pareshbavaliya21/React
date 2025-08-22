import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Printname from "./Printname";

function App() {
  let name = "paresh";
  return <Printname fname={name}></Printname>;
}

export default App;
