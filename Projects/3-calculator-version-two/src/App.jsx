import { useState } from "react";
import "./App.css";
import style from "./App.module.css";
import ButtonContainer from "./Components/ButtonContainer";
import Display from "./Components/Display";
function App() {
  const [calval, setcalval] = useState("");
  const onbuttonclick = (buttontext) => {
    console.log(buttontext);
    if (buttontext === "C") {
      setcalval("");
    } else if (buttontext === "=") {
      const result = eval(calval);
      setcalval(result);
    } else {
      let newdisplayval = calval + buttontext;
      setcalval(newdisplayval);
    }
  };
  return (
    <center>
      <div className={style.calculator}>
        <Display displayval={calval}></Display>
        <ButtonContainer onbuttonclick={onbuttonclick}></ButtonContainer>
      </div>
    </center>
  );
}

export default App;
