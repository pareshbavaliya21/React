import React, { useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import styles from "./Pricing.module.css";
import { useSelector } from "react-redux";
import store from "../Store";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  const [pricingMode, setPricingMode] = useState("3 Months"); // State for pricing mode
  const formdata = useSelector((store) => store.signupPageData);
  const togglePricing = (mode) => {
    setPricingMode(mode);
  };
  const navigate = useNavigate();
  const pricingPlans = [
    {
      title: "Admin Mobile App",
      "3 Months": "₹450",
      Yearly: "₹1200",
      "2 Years": "₹2200",
      "3 Years": "₹3000",
      "One Time": "₹4500",
      featuresList: [
        "Add New Customer",
        "Complain Generation",
        "Complain Assign",
        "Complain Reject",
        "Spare Replacement Entry",
        "Select Payment Method",
        "Customer Signature",
        "Service Report Generation",
      ],
      features: [true, true, false, true, true, false, false, true],
      btnText: "Get Started",
    },
    {
      title: "System Dashboard",
      "3 Months": "₹1500",
      Yearly: "₹4000",
      "2 Years": "₹7500",
      "3 Years": "₹10000",
      "One Time": "₹15000",
      featuresList: [
        "Add New Customer",
        "Complain Generation",
        "Complain Assign",
        "Complain Reject",
        "Spare Replacement Entry",
        "Select Payment Method",
        "Customer Signature",
        "Service Report Generation",
      ],
      features: [true, true, true, false, true, true, true, true],
      btnText: "Get Started",
    },
    {
      title: "Customer Mobile App",
      "3 Months": "₹1500",
      Yearly: "₹4000",
      "2 Years": "₹7500",
      "3 Years": "₹10000",
      "One Time": "₹15000",
      featuresList: [
        "Add New Customer",
        "Complain Generation",
        "Complain Assign",
        "Complain Reject",
        "Spare Replacement Entry",
        "Select Payment Method",
        "Customer Signature",
        "Service Report Generation",
      ],
      features: [true, false, false, true, true, true, false, false],
      btnText: "Get Started",
    },
    {
      title: "Full system on server",
      "3 Months": "₹6000",
      Yearly: "₹80000",
      "2 Years": "₹9000",
      "3 Years": "₹180000",
      "One Time": "₹100000",
      featuresList: [
        "Add New Customer",
        "Complain Generation",
        "Complain Assign",
        "Complain Reject",
        "Spare Replacement Entry",
        "Select Payment Method",
        "Customer Signature",
        "Service Report Generation",
      ],
      features: [true, false, true, false, false, true, false, true],
      btnText: "Get Started",
    },
    {
      title: "Technician Mobile App",
      "3 Months": "₹450",
      Yearly: "₹12000",
      "2 Years": "₹2200",
      "3 Years": "₹30000",
      "One Time": "₹45000",
      featuresList: [
        "Add New Customer",
        "Complain Generation",
        "Complain Assign",
        "Complain Reject",
        "Spare Replacement Entry",
        "Select Payment Method",
        "Customer Signature",
        "Service Report Generation",
      ],
      features: [false, true, true, true, false, true, false, false],
      btnText: "Get Started",
    },
    {
      title: "Inventory Sales Purchase",
      "3 Months": "₹5000",
      Yearly: "₹12000",
      "2 Years": "₹2000",
      "3 Years": "₹30000",
      "One Time": "₹50000",
      featuresList: [
        "Add New Customer",
        "Complain Generation",
        "Complain Assign",
        "Complain Reject",
        "Spare Replacement Entry",
        "Select Payment Method",
        "Customer Signature",
        "Service Report Generation",
      ],
      features: [true, true, true, true, true, true, true, true],
      btnText: "Get Started",
    },
  ];

  return (
    <div className={styles.container}>
      <header>
        <h1 className="fs-4 flex justify-center">
          <img
            className="h-[60px] mb-6 hover:h-[65px] hover:transition-transform"
            src="logo.png"
            alt="Logo"
          />
        </h1>
        <nav>
          <a href="#">Intro</a>
          <a href="#">Features</a>
          <a href="#">Overview</a>
          <a href="#">Pricing</a>
        </nav>
        <div className={styles["pricing-header"]}>
          <h1>Take control of your productivity</h1>
          <p>
            Start small and free, upgrade as you go. Take control of everything.
          </p>
        </div>
      </header>
      {/* Pricing Switch */}
      <div className={styles.switchContainer}>
        {["3 Months", "Yearly", "2 Years", "3 Years", "One Time"].map(
          (duration) => (
            <button
              key={duration}
              className={`${styles.switchBtn} ${
                pricingMode === duration ? styles.active : ""
              }`}
              onClick={() => togglePricing(duration)}
            >
              {duration}
            </button>
          )
        )}
      </div>
      {/* Pricing Cards */}
      <main>
        <div className={styles.row}>
          {pricingPlans.map((plan, index) => (
            <div key={index} className={`${styles.card}`}>
              <div className={styles["card-header"]}>{plan.title}</div>
              <div className={styles["card-body"]}>
                <h1 className={styles["pricing-card-title"]}>
                  {plan[pricingMode]}
                </h1>
                <ul>
                  {plan.featuresList.map((feature, i) => (
                    <li key={i} className={styles.featureItem}>
                      <span className={styles.featureIcon}>
                        {plan.features[i] ? (
                          <FaCheck className="text-green-500" />
                        ) : (
                          <FaTimes className="text-red-500" />
                        )}
                      </span>
                      &nbsp;&nbsp;&nbsp;{feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`${styles.btn} hover:scale-110 hover:font-bold hover:bg-blue-800`}
                  onClick={() => navigate("/")}
                >
                  {plan.btnText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <p>{formdata.companyName}</p>
      <p>{formdata.personName}</p>
      <p>{formdata.email}</p>
      <p>{formdata.mobileNumber}</p>
      <p>{formdata.pincode}</p>
      <p>{formdata.alternatePhoneNumber}</p>
      <p>{formdata.location?.city}</p>
      <p>{formdata.location?.state}</p>
      <p>{formdata.location?.country}</p>
    </div>
  );
};

export default Pricing;

// //  companyName: "",
// personName: "",
// email: "",
// mobileNumber: "",
// alternatePhoneNumber: "",
// password: "",
// confirmPassword: "",
// address: "",
// pincode: "",
// });

// const [errors, setErrors] = useState({});
// const [location, setLocation] = useState({
// city: "",
// state: "",
// province: "",
// country: "",
// });
