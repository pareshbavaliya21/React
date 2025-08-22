import First from "./Componets/First";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import MovieTrailer from "./Componets/Second";
import Third from "./Componets/Third";

function App() {
  return (
    // <>
    //   <Router>
    //     <Routes>
    //       <Route path="/" element={<First />} />
    //       <Route path="/second" element={<MovieTrailer />} />
    //     </Routes>
    //   </Router>
    // </>
    <Third />
  );
}

export default App;
