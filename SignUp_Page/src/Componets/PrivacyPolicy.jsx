import React from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

const PrivacyPolicy = () => {
  return (
    <div
      id="privacyPolicy"
      className="privacy-policy pt-9 mt-9 justify-center text-center overflow-x-auto container bg-gray-100 rounded-lg shadow-lg"
      style={{
        backgroundImage: 'url("https://source.unsplash.com/1600x900/?privacy")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "50px 0",
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 3 }}
      >
        {/* Privacy Policy Section */}
        <section className="section section-height-3 bg-transparent m-0 border-0 overflow-x-auto">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="row py-4">
              <div className="col text-center">
                <motion.h2 className="text-gray-800 font-bold text-3xl md:text-4xl mb-4">
                  Privacy Policy
                </motion.h2>
                <p className="text-gray-600 text-lg md:text-xl mb-6">
                  Your privacy is important to us. This policy outlines how we
                  collect, use, and protect your information.
                </p>
              </div>
            </div>

            {/* Introduction */}
            <div className="introduction bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Introduction</h3>
              <p className="text-gray-700 mb-4">
                At 3ipos, we are committed to safeguarding the privacy of our
                users. This Privacy Policy explains how we collect, use, and
                protect your personal information when you visit our website or
                use our services.
              </p>
            </div>

            {/* Data Collection */}
            <div className="data-collection bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Data Collection</h3>
              <p className="text-gray-700 mb-4">
                We may collect personal information from you when you:
              </p>
              <ul className="mb-4 text-gray-700">
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 3 }}
                  className="mb-2"
                >
                  Register on our site
                </motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 3 }}
                  className="mb-2"
                >
                  Subscribe to our newsletter
                </motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 3 }}
                  className="mb-2"
                >
                  Fill out a form
                </motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 3 }}
                  className="mb-2"
                >
                  Interact with our services
                </motion.li>
              </ul>
              <p>
                The types of personal information we may collect include your
                name, email address, phone number, and any other information you
                provide.
              </p>
            </div>

            {/* Data Usage */}
            <div className="data-usage bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Data Usage</h3>
              <p className="text-gray-700 mb-4">
                We use the information we collect for various purposes,
                including:
              </p>
              <ul className=" mb-4 text-gray-700">
                <li className="mb-2">To provide and maintain our services</li>
                <li className="mb-2">
                  To notify you about changes to our services
                </li>
                <li className="mb-2">
                  To allow you to participate in interactive features
                </li>
                <li className="mb-2">To provide customer support</li>
                <li className="mb-2">
                  To gather analysis or valuable information
                </li>
              </ul>
            </div>

            {/* User Rights */}
            <div className="user-rights bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">User Rights</h3>
              <p className="text-gray-700 mb-4">You have the right to:</p>
              <ul className=" mb-4 text-gray-700">
                <li className="mb-2">Access your personal information</li>
                <li className="mb-2">
                  Request correction of your personal information
                </li>
                <li className="mb-2">
                  Request deletion of your personal information
                </li>
                <li className="mb-2">
                  Object to the processing of your personal information
                </li>
                <li className="mb-2">
                  Withdraw consent at any time where we rely on your consent to
                  process your personal information
                </li>
              </ul>
              <p>
                To exercise these rights, please contact us using the
                information provided below.
              </p>
            </div>

            {/* Contact Information */}
            <div className="contact-info bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Contact Us</h3>
              <p>
                If you have any questions about this Privacy Policy, please
                contact us:
              </p>
              <p className="mb-4 font-semibold text-italic">
                Email: brijeshkidinaria@gmail.com
              </p>
              <p>Phone: +91 9426765160</p>
              <p className="mt-7">
                <b>
                  <i>Brijesh Kodinaria</i>
                </b>
              </p>
              <span className="text-sm">AMARTYR ERP SOFTWARE</span>
            </div>

            {/* Call to Action */}
            <div className="call-to-action mt-6">
              <button
                className="bg-orange-500 text-white font-bold py-2 px-4 rounded shadow-lg hover:bg-orange-600 transition duration-300"
                onClick={() => {
                  toast("Thank you for reviewing our Privacy Policy!");
                }}
              >
                Acknowledge
              </button>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default PrivacyPolicy;
