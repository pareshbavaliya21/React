import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import FetchItems from "../Components/FetchItems";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import LoadingSpinner from "../Components/LoadingSpinner";

function App() {
  const fetchStatus = useSelector((store) => store.fatchstatus);
  return (
    <>
      <Header />
      <FetchItems />
      {fetchStatus.currentlyFetching ? <LoadingSpinner /> : <Outlet />}

      <Footer />
    </>
  );
}

export default App;
