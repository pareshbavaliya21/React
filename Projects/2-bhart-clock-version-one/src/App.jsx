import "./App.css";
import Clockheading from "./Componets/Clockheading";
import Clockslogan from "./Componets/Clockslogan";
import CurrTime from "./Componets/CurrTime";

function App() {
  return (
    <center>
      <Clockheading></Clockheading>
      <Clockslogan></Clockslogan>
      <CurrTime></CurrTime>
    </center>
  );
}

export default App;
