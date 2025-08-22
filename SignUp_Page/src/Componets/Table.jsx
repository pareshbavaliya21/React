import React, { useState } from "react";
import styles from "./Table.module.css";

const tabPrices = {
  "3 Months": ["₹450", "₹450", "₹1500", "₹1500", "₹5000"],
  Yearly: ["₹1200", "₹1200", "₹4000", "₹4000", "₹12000"],
  "2 Years": ["₹2200", "₹2200", "₹7500", "₹7500", "₹20000"],
  "3 Years": ["₹3000", "₹3000", "₹10000", "₹10000", "₹30000"],
  "One Time": ["₹4500", "₹4500", "₹15000", "₹15000", "₹50000"],
};

const featuresList = [
  "Add New Customer",
  "Complain Generation",
  "Complain Assign",
  "Complain Reject",
  "Spare Replacement Entry",
  "Select Payment Method",
  "Customer Signature",
  "Service Report Generation",
];

const data = [
  {
    name: "Admin Mobile App",
    features: [true, true, false, true, true, false, false, true],
    license: 1,
  },
  {
    name: "Technician Mobile App",
    features: [false, true, true, true, false, true, false, false],
    license: 1,
  },
  {
    name: "System Dashboard",
    features: [true, true, true, false, true, true, true, true],
    license: 1,
  },
  {
    name: "Customer Mobile App",
    features: [true, false, false, true, true, true, false, false],
    license: 5000,
  },
  {
    name: "Inventory Sales Purchase",
    features: [true, true, true, true, true, true, true, true],
    license: "#8",
  },
];

const PricingTable = () => {
  const [activeTab, setActiveTab] = useState("3 Months");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const currentPrices = tabPrices[activeTab];

  return (
    <div className={styles.tableContainer}>
      {/* Tabs */}
      <ul className="nav nav-tabs text-center px-3 rounded-lg justify-center">
        {Object.keys(tabPrices).map((tab, index) => (
          <li
            className={`nav-item px-3 py-2 ${
              activeTab === tab ? "active" : ""
            }`}
            key={index}
          >
            <a
              className="nav-link lg:text-xl text-italic"
              href="#"
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </a>
          </li>
        ))}
      </ul>

      {/* Table */}
      <table className={styles.pricingTable}>
        <thead>
          <tr>
            <th>Price(₹)</th>
            {data.map((item, index) => (
              <th key={index}>{item.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Price</td>
            {currentPrices.map((price, index) => (
              <td key={index}>{price}</td>
            ))}
          </tr>
          {featuresList.map((feature, index) => (
            <tr key={index}>
              <td>{feature}</td>
              {data.map((item, dataIndex) => (
                <td key={dataIndex}>
                  {item.features[index] ? (
                    <span className={styles.checkmark}>✔</span>
                  ) : (
                    <span className={styles.crossmark}>–</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td>No of license</td>
            {data.map((item, index) => (
              <td key={index}>{item.license}</td>
            ))}
          </tr>
          <tr>
            <td></td>
            {data.map((item, index) => (
              <td key={index}>
                <button className={styles.signupButton}>Sign Up</button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PricingTable;
