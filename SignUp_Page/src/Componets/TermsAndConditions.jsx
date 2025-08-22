import React from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

const TermsAndConditions = () => {
  return (
    <div
      id="termsAndConditions"
      className="terms-and-conditions pt-9 mt-9 justify-center text-center overflow-x-auto container bg-gray-100 rounded-lg"
      style={{
        backgroundImage: 'url("https://source.unsplash.com/1600x900/?terms")',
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
        {/* Terms and Conditions Section */}
        <section className="section section-height-3 bg-transparent m-0 border-0 overflow-x-auto">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="row py-4">
              <div className="col text-center">
                <motion.h2 className="text-gray-800 font-bold text-3xl md:text-4xl mb-4">
                  Terms and Conditions
                </motion.h2>
                <p className="text-gray-600 text-lg md:text-xl mb-6">
                  Please read these terms and conditions carefully before using
                  our services.
                </p>
              </div>
            </div>

            {/* Introduction */}
            <div className="introduction bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Introduction</h3>
              <p className="text-gray-700 mb-4">
                These terms and conditions govern your use of our website and
                services. By accessing or using our services, you agree to be
                bound by these terms.
              </p>
            </div>

            {/* Acceptance of Terms */}
            <div className="acceptance bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">
                Acceptance of Terms
              </h3>
              <p className="text-gray-700 mb-4">
                By using our services, you confirm that you accept these terms
                and that you agree to comply with them. If you do not agree to
                these terms, you must not use our services.
              </p>
            </div>

            {/* Changes to Terms */}
            <div className="changes bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Changes to Terms</h3>
              <p className="text-gray-700 mb-4">
                We may revise these terms from time to time. Any changes will be
                posted on this page, and your continued use of our services
                after any changes constitutes your acceptance of the new terms.
              </p>
            </div>

            {/* User Responsibilities */}
            <div className="responsibilities bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">
                User Responsibilities
              </h3>
              <p className="text-gray-700 mb-4">
                You are responsible for ensuring that any information you
                provide is accurate and up to date. You must not use our
                services for any unlawful purpose.
              </p>
            </div>

            {/* Limitation of Liability */}
            <div className="liability bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">
                Limitation of Liability
              </h3>
              <p className="text-gray-700 mb-4">
                To the fullest extent permitted by law, we will not be liable
                for any loss or damage arising from your use of our services.
              </p>
            </div>

            {/* Contact Information */}
            <div className="contact-info bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Contact Us</h3>
              <p>
                If you have any questions about these terms and conditions,
                please contact us:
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
                  toast("Thank you for reviewing our Terms and Conditions!");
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

export default TermsAndConditions;
