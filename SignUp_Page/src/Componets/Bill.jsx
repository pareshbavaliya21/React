import React from "react";
import { useSelector } from "react-redux";
// import { FaTimes, FaCheck } from "react-icons/fa6";
import { FaTimes, FaCheck } from "react-icons/fa";
import styles from "./BillGeneration.module.css";

const BillGeneration = () => {
  const productDetails = useSelector((store) => store.data);
  const featuresList = useSelector((store) => store.featuresList);
  const productPrice = useSelector((store) => store.tabPrices);

  console.log("product total price", productPrice);

  // Calculate the total price using reduce
  const total = productPrice.reduce((accumulator, price) => {
    // Remove "₹" if it exists and convert to number
    const numericPrice = parseFloat(price.replace(/₹/, ""));
    return accumulator + numericPrice;
  }, 0);

  console.log("Total:", total);
  // Sample data for client and your details
  const clientName = "John Doe";
  const yourName = "Your Company Name";
  const clientAddress = "123 Client St, City, Country";
  const yourAddress = "456 Your St, City, Country";
  const invoiceNumber = "INV-123456";
  const referenceNumber = "REF-789012";
  const date = new Date().toLocaleDateString();

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center py-6">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-700">
            <span>
              <img src="logo.png" className="w-[104px]" alt="Logo" />
            </span>{" "}
            Bill Generation
          </h1>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Invoice Details
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <strong>Date:</strong> {date}
            </div>
            <div>
              <strong>Invoice No:</strong> {invoiceNumber}
            </div>
            <div>
              <strong>Reference No:</strong> {referenceNumber}
            </div>
            <div>
              <strong>Client Name:</strong> {clientName}
            </div>
            <div>
              <strong>Your Name:</strong> {yourName}
            </div>
            <div>
              <strong>Client Address:</strong> {clientAddress}
            </div>
            <div>
              <strong>Your Address:</strong> {yourAddress}
            </div>
          </div>

          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Job Details
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr>
                  <th className="border border-gray-300 px-4 py-2">#</th>
                  <th className="border border-gray-300 px-4 py-2">
                    Job Description
                  </th>
                  <th className="border border-gray-300 px-4 py-2">Role</th>
                  <th className="border border-gray-300 px-4 py-2">Qty</th>
                  <th className="border border-gray-300 px-4 py-2">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {productDetails.map((product, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 px-4 py-2">
                      {index + 1}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {product.name}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      Product Role
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {product.license}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {productPrice[index]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold text-gray-800">Summary</h3>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-700">Subtotal</span>
                <span className="font-bold text-gray-800">${total}</span>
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
              <div className="flex justify-between">
                <span className="text-gray-700">Tax</span>
                <span className="font-bold text-gray-800">20%</span>
              </div>
              <div className="flex justify-between mt-2 border-t pt-2">
                <span className="text-lg font-semibold">Total</span>
                <span className="font-bold text-xl text-gray-800">
                  ${total + 40 - 40 - 46 + total * 0.2}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg shadow-sm mt-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Payment Details
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <strong>Account Holder:</strong> Your Name
            </div>
            <div>
              <strong>Account Number:</strong> 1234567890
            </div>
            <div>
              <strong>IFSC Code:</strong> ABCD1234567
            </div>
            <div>
              <strong>UPI:</strong> yourupi@bank
            </div>
            <div>
              <strong>Email Address:</strong> yourname@example.com
            </div>
            <div>
              <strong>Mobile Number:</strong> +1234567890
            </div>
            <div>
              <strong>Subtotal:</strong> ${total}
            </div>
            <div>
              <strong>Tax (20%):</strong> ${(total * 0.2).toFixed(2)}
            </div>
            <div className="col-span-2 flex justify-between border-t pt-2">
              <span className="text-lg font-semibold">Final Total</span>
              <span className="font-bold text-xl text-gray-800">
                ${(total + 40 - 40 - 46 + total * 0.2).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillGeneration;
