import { useSelector } from "react-redux";
import "./App.css";
import Contral from "./Components/Contral";
import DisplayCounter from "./Components/DisplayCounter";
import Header from "./Components/Header";
import PrivacyMessage from "./Components/PrivacyMessage";

function App() {
  const privacy = useSelector((store) => store.privacy);
  return (
    <div className="px-4 py-5 my-5 text-center">
      <Header></Header>
      <div className="col-lg-6 mx-auto">
        {privacy ? <PrivacyMessage /> : <DisplayCounter />}

        <Contral></Contral>
      </div>
    </div>
  );
}

export default App;
