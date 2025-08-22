import { Route, Routes } from "react-router-dom";
import "./App.css";
import Cursor from "./Componets/Cursor";
import Navbar from "./Componets/Home";
import Pricing from "./Componets/Pricing";
import SignUpPage from "./Componets/SignUpPage";
import PricingTable from "./Componets/Table";
import Payment from "./Componets/Payment";
import AboutUs from "./Componets/AboutUs";
import PrivacyPolicy from "./Componets/PrivacyPolicy";
import TermsAndConditions from "./Componets/TermsAndConditions";
import ContactUs from "./Componets/ContactUs";
import Cancellation from "./Componets/Cancellation";
import Refunds from "./Componets/Refunds";
import BillGeneration from "./Componets/Bill";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navbar />}></Route>
        <Route path="/Signup" element={<SignUpPage />}></Route>
        <Route path="/Pricing" element={<Pricing />}></Route>
        <Route path="/payment" element={<Payment />}></Route>

        <Route path="/cancellation" element={<Cancellation />}></Route>
        <Route path="/refunds" element={<Refunds />}></Route>
        <Route path="/about-us" element={<AboutUs />}></Route>
        <Route path="/contact-us" element={<ContactUs />}></Route>
        <Route path="/privacy-policy" element={<PrivacyPolicy />}></Route>
        <Route
          path="/terms-and-condition"
          element={<TermsAndConditions />}
        ></Route>
        <Route path="/bill-generation" element={<BillGeneration />}></Route>
      </Routes>
    </>
  );
}

export default App;
