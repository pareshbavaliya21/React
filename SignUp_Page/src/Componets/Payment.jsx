import { Toast } from "bootstrap";
import React, { useState } from "react";
import { FaCheck, FaListCheck } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import styles from "./Pricing.module.css";
import { FaTimes } from "react-icons/fa";
const Payment = () => {
  const navigate = useNavigate();
  const productDetails = useSelector((store) => store.data);
  const featuresList = useSelector((store) => store.featuresList);
  const productPrice = useSelector((store) => store.tabPrices);
  console.log("Prices: ", productPrice);

  console.log("featuresList:", featuresList);

  console.log("Product Details: ", productDetails);

  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [date, setDate] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [isDiscountChecked, setIsDiscountChecked] = useState(false);

  const [userType, setUserType] = useState("guest");
  const handleEditCart = () => {
    navigate("/pricing");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !cardHolder ||
      !cardNumber ||
      !cvv ||
      !date ||
      !email ||
      !phone ||
      !address
    ) {
      alert("Please fill in all the fields.");
      return;
    }

    // Handle form submission logic here
    console.log("Form submitted");
    alert(
      "Thankyou for visiting us , Your 🛒Order has been placed successfully!!"
    );
    navigate("/bill-generation");
  };

  // console.log(total); // This will give you the total price
  // Assuming productPrice is the list of prices fetched from the store
  // const productPrice = [20, 30, 50]; // This would come from your store fetch

  // Calculate the total price using reduce
  const total = productPrice.reduce((accumulator, price) => {
    return accumulator + price;
  }, 0);

  // Render the total
  const tabPricetotal = productPrice.map((price, index) => {
    return (
      <div key={index}>
        Price of product {index + 1}: ${price}
      </div>
    );
  });

  console.log("Total Price: ", total); // This will log the total price

  // return (
  //   <div>
  //     {tabPricetotal}
  //     <div>Total Price: ${total}</div>
  //   </div>
  // );

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center py-6">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-weight-600 font-bold  text-gray-700">
            <span>
              <img src="logo.png" className="w-[104px]" alt="" />
            </span>{" "}
            3l POS | My Checkout
          </h1>
        </div>
        {/* {console.log(productDetails)} */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">
                Your Order
              </h2>
              <button
                className="text-lg text-blue-700 cursor-pointer font-weight-900 hover:scale-105 hover:text-blue-900"
                onClick={handleEditCart}
              >
                Edit Cart
              </button>
            </div>

            {productDetails.map((product, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b py-4"
              >
                <img
                  src="laptop.png"
                  alt="product_img"
                  className="w-16 h-16 object-cover rounded-md"
                />
                <div className="ml-4 flex-1">
                  <h3 className="text-lg flex justify-between font-semibold text-gray-950">
                    {product.name}
                    <span></span>
                  </h3>

                  <ul>
                    {featuresList.map((feature, i) => (
                      <li
                        key={i}
                        className={`${styles.featureItem} flex items-center text-sm`}
                      >
                        <span className={styles.featureIcon}>
                          {product.features[i] ? (
                            <FaCheck className="text-green-500" />
                          ) : (
                            <FaTimes className="text-red-500" />
                          )}
                        </span>
                        &nbsp;&nbsp;&nbsp;{feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2">
                    <span className="text-gray-600">No of Licenses: </span>
                    <span className="font-semibold">{product.license}</span>
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-6">
              <h3 className="text-xl font-semibold text-gray-800">
                Discount Code
              </h3>
              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-2 cursor-pointer font-weight-700 font-bold text-blue-700"
                    checked={isDiscountChecked}
                    onChange={(e) => setIsDiscountChecked(e.target.checked)}
                  />
                  <span className="text-gray-700 font-weight-700 text-md">
                    Product Name
                  </span>
                </div>
                <span className="text-green-600 text-sm items-center flex gap-2">
                  Applied <FaListCheck />
                </span>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="font-bold text-gray-800">$460</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Shipping Cost</span>
                  <span className="font-bold text-gray-800">$40</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Coupon Discount</span>
                  <span className="font-bold text-gray-800">-$40</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Other Discount</span>
                  <span className="font-bold text-gray-800">-$46</span>
                </div>
                <div className="flex justify-between mt-2 border-t pt-2">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="font-bold text-xl text-gray-800">$400</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
            <div className="mb-6 space-y-4">
              {/* <div className="mb-6 space-y-4"> */}
              <h2 className="text-xl font-semibold text-gray-800">
                User Details
              </h2>
              <div className="flex gap-4 mb-6">
                {/* Signed User Button */}
                <button
                  className={`w-full py-2 px-4 font-semibold rounded-md shadow-md focus:outline-none ${
                    userType === "signed"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-300 text-gray-700"
                  } hover:bg-blue-600 active:bg-blue-700 hover:text-white font-bold`}
                  onClick={() => setUserType("signed")}
                >
                  Signed User
                </button>
                {/* Guest User Button */}
                <button
                  className={`w-full py-2 px-4 font-semibold rounded-md shadow-md  ${
                    userType === "guest"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-300 text-gray-700"
                  } hover:bg-blue-600 active:bg-blue-700 hover:text-white font-bold`}
                  onClick={() => setUserType("guest")}
                >
                  Guest User
                </button>
              </div>

              {["Email Address", "Phone Number", "Shipping Address"].map(
                (label, index) => (
                  <div key={index} className="mb-4">
                    <label className="block text-gray-700 text-md font-weight-700 font-semibold">
                      {label}
                    </label>
                    <input
                      type="text"
                      placeholder={label}
                      value={
                        label === "Email Address"
                          ? email
                          : label === "Phone Number"
                          ? phone
                          : address
                      }
                      onChange={(e) =>
                        label === "Email Address"
                          ? setEmail(e.target.value)
                          : label === "Phone Number"
                          ? setPhone(e.target.value)
                          : setAddress(e.target.value)
                      }
                      className="w-full mt-2 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                )
              )}
            </div>

            <div className="mt-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Payment Method
              </h2>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Cardholder Name"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Credit Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="flex justify-between mb-4">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="px-2 py-2"
                  placeholder="dd/mm/yyyy"
                />
                <input
                  type="number"
                  maxLength="3"
                  minLength="3"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  className="px-2 py-2"
                  placeholder="CVV"
                />
              </div>

              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  className="mr-2 text-blue-700 font-weight-500 cursor-pointer"
                />
                <span className="text-md text-blue-700 font-bold font-weight-700">
                  I agree to the terms and conditions
                </span>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full cursor-pointer py-3 bg-black text-white text-lg font-semibold rounded-md hover:bg-gray-800"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;

// or 'signed'
