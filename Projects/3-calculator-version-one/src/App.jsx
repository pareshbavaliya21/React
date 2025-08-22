import "./App.css";
import style from "./App.module.css";
import ButtonContainer from "./Components/ButtonContainer";
import Display from "./Components/Display";
function App() {
  return (
    <center>
      <div className={style.calculator}>
        <Display></Display>
        <ButtonContainer></ButtonContainer>
      </div>
    </center>
  );
}

export default App;
