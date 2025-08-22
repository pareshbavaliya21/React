import React from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

const AboutUs = () => {
  return (
    <div
      id="aboutUs"
      className="about-us pt-9 mt-9 justify-center text-center overflow-x-auto container bg-gray-50 shadow-md rounded-lg"
      style={{
        backgroundImage:
          'url("https://source.unsplash.com/1600x900/?technology")',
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
        {/* About Us Section */}
        <section className="section section-height-3 bg-transparent m-0 border-0 overflow-x-auto">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="row py-4">
              <div className="col text-center">
                <motion.h1 className="text-gray-800 font-bold text-4xl md:text-4xl mb-4">
                  About Us
                </motion.h1>
                <p className="text-gray-600 text-lg md:text-xl mb-6">
                  At 3ipos, we are dedicated to transforming the way businesses
                  operate through innovative IT solutions.
                </p>
              </div>
            </div>

            {/* Company Overview */}
            <div className="company-overview bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Company Overview</h3>
              <p className="text-gray-700 mb-4">
                Our focus on Enterprise Resource Planning (ERP) software
                empowers organizations to streamline their processes, enhance
                productivity, and drive growth.
              </p>
              <p className="text-gray-700">
                Our mission is to provide cutting-edge technology that meets the
                unique needs of our clients, enabling them to thrive in a
                competitive landscape.
              </p>
            </div>

            {/* Our Values */}
            <div className="our-values bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Our Values</h3>
              <ul className=" text-gray-900">
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 3 }}
                  className="mb-2"
                >
                  Innovation
                </motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 3 }}
                  className="mb-2"
                >
                  Integrity
                </motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 3 }}
                  className="mb-2"
                >
                  Collaboration
                </motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 3 }}
                  className="mb-2"
                >
                  Customer Focus
                </motion.li>
              </ul>
            </div>

            {/* Our Team */}
            <div className="our-team bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="font-semibold text-2xl mb-2">Our Team</h3>
              <p className="text-gray-700">
                Our team of experienced professionals brings a wealth of
                knowledge and expertise to the table. We are passionate about
                technology and dedicated to helping our clients succeed.
              </p>
            </div>

            {/* Call to Action */}
            <div className="call-to-action mt-6">
              <button
                className="bg-orange-500 text-white font-bold py-2 px-4 rounded shadow-lg hover:bg-orange-600 transition duration-300"
                onClick={() => {
                  toast("Thank you for your interest in 3ipos!");
                }}
              >
                Contact Us
              </button>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default AboutUs;
