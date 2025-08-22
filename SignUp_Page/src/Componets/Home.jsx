import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { redirect, useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import {
  FaAddressCard,
  FaCheck,
  FaMinus,
  FaPhone,
  FaVoicemail,
} from "react-icons/fa";
import { FaAddressBook, FaCartShopping } from "react-icons/fa6";
import { ImOffice } from "react-icons/im";
import { MdOutlinePermContactCalendar } from "react-icons/md";
import "../Componets/Home.css";
import styles from "./Table.module.css";
import { IoMdClose } from "react-icons/io";
import Pricing from "./Pricing";
import { useDispatch, useSelector } from "react-redux";
import { dataAction } from "../Store/dataSlice";
import { tabPricesAction } from "../Store/tabPricesSlice";
import { IoBagCheck, IoCart } from "react-icons/io5";
import { bagAction } from "../Store/bagSlice";
import { featuresListAction } from "../Store/featuresListSlice";
import { toast } from "react-toastify";
const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const Prices = useSelector((store) => store.tabPrices);
  const [bagItem, setBagItem] = useState(1);
  const totalbagItem = useSelector((store) => store.bag);
  const [activeTabMenu, setActiveTabMenu] = useState("#");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [toggleBar, setToggleBar] = useState(false);
  const [activeTab, setActiveTab] = useState("3 Months");
  const [footerTab, setFooterTab] = useState("INTRO");

  const scrollToSectionPricing = () => {
    const section = document.getElementById("pricing");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const handleFooterTabClick = (tab) => {
    setFooterTab(tab);
  };
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const tabPrices = {
    "3 Months": ["₹450", "₹450", "₹1500", "₹1500", "₹5000", "60000"],
    Yearly: ["₹1200", "₹1200", "₹4000", "₹4000", "₹12000", "80000"],
    "2 Years": ["₹2200", "₹2200", "₹7500", "₹7500", "₹20000", "90000"],
    "3 Years": ["₹3000", "₹3000", "₹10000", "₹10000", "₹30000", "180000"],
    "One Time": ["₹4500", "₹4500", "₹15000", "₹15000", "₹50000", "100000"],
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
  dispatch(featuresListAction.addInitialData(featuresList));
  const data = [
    {
      name: "Admin Mobile App",
      features: [true, true, false, true, true, false, false, true],
      license: 0,
    },
    {
      name: "Technician Mobile App",
      features: [false, true, true, true, false, true, false, false],
      license: 1,
    },
    {
      name: "System Dashboard",
      features: [true, true, true, false, true, true, true, true],
      license: 2,
    },
    {
      name: "Customer Mobile App",
      features: [true, false, false, true, true, true, false, false],
      license: 3,
    },
    {
      name: "Inventory Sales Purchase",
      features: [true, true, true, true, true, true, true, true],
      license: 4,
    },
    {
      name: "Full System On Server",
      features: [true, false, true, false, false, true, false, true],
      license: 5,
    },
  ];
  const currentPrices = tabPrices[activeTab];
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/Signup"); // This will redirect the user to the Signup page
  };

  const scrollToSection = (e, section) => {
    e.preventDefault; // Prevent default link behavior
    const sectionP = document.getElementById(section);
    if (sectionP) {
      sectionP.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.div
        className="main justify-center flex flex-col gap-4 sm:justify-start md:justify-center"
        style={{
          scrollBehavior: "smooth",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Navbar Section */}
        <motion.div
          style={{
            height: "75vh",
          }}
          className="navbar parent flex flex-row sm:flex-row sm:justify-center curved-border position-relative border-0 items-center justify-between bg-orange-500 py-3 px-4 sm:px-10 rounded-b-[40%] "
          initial={{ y: -200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <motion.div className="items child flex gap-8 w-full sm:w-[100%] text-white font-bold text-lg sm:text-xl sm:justify-center lg:justify-center items-center text-center">
            {" "}
            <motion.div className="flex lg:hidden w-full md:absolute left-0 top-4 sm:absolute sm:left-0 sm:top-4">
              <nav className="navbar navbar-expand-lg d-lg-none d-md-none d-sm-none absolute left-0 top-0">
                <div className="container-fluid">
                  <button
                    // className="navbar-toggler cursor-pointer"
                    className="navbar-toggler text-white outline-none p-0 relative left-0 top-3"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarTogglerDemo01"
                    aria-controls="navbarTogglerDemo01"
                    aria-expanded="true"
                    aria-label="Toggle navigation"
                    onClick={toggleMenu}
                  >
                    <span className="navbar font-bold cursor-pointer text-lg px-2">
                      <GiHamburgerMenu className="" size={24} />
                    </span>{" "}
                  </button>

                  <div
                    className="collapse navbar-collapse rounded-lg align-items-start"
                    id="navbarTogglerDemo01"
                  >
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 font-bold">
                      <span className="nav-item">
                        <a
                          className="nav-link active"
                          aria-current="page"
                          href="#home"
                          onClick={(e) => scrollToSection(e, "#home")}
                        >
                          Home
                        </a>
                      </span>
                      <span className="nav-item">
                        <a
                          className="nav-link"
                          href="#overview"
                          onClick={(e) => scrollToSection(e, "#overview")}
                        >
                          Overview
                        </a>
                      </span>
                      <span className="nav-item">
                        <a
                          className="nav-link"
                          href="#pricing"
                          // onClick={scrollToSectionPricing}
                        >
                          Pricing
                        </a>
                      </span>
                      <span className="nav-item">
                        <a
                          className="nav-link"
                          href="#features"
                          onClick={(e) => scrollToSection(e, "#features")}
                        >
                          Features
                        </a>
                      </span>
                      <span className="nav-item">
                        <a
                          className="nav-link"
                          href="#"
                          onClick={() => navigate("/about-us")}
                        >
                          About Us
                        </a>
                      </span>
                      <span className="nav-item">
                        <a
                          className="nav-link"
                          href="#"
                          onClick={() => navigate("/contact-us")}
                        >
                          Contact Us
                        </a>
                      </span>

                      <span className="nav-item">
                        <a className="nav-link" href="/Signup">
                          Login
                        </a>
                      </span>
                    </ul>
                  </div>
                </div>
              </nav>
            </motion.div>
            {/* <div className="justify-between flex">
              
            </div> */}
            <div className="logo hover:cursor-pointer hover:scale-125 absolute left-2 px-4 py-4 sm:absolute font-bold">
              <img
                className="header -logo-sticky lg:h-[56px] opacity-1 rounded-lg d-md-block  d-none d-lg-block"
                alt="Porto"
                src="/logo1.png"
                height={87}
                width={97}
                onClick={() => navigate("/")}
              />
            </div>
            <div className="text-center justify-items-center px-8 flex w-full d-none sm:justify-center sm:justify-content-center d-sm-block d-lg-block lg:text-xl xl:text-xl sm:text-md  md:text-md xs:text-xs py-2 sm:px-4">
              <a
                href="#"
                onClick={() => setActiveTabMenu("#")}
                className={`text-white px-3 active:border-b-4 mx-auto underline-offset-2px mx:auto border-orange-700 py-2 hover:text-orange-400 ${
                  activeTabMenu === "#"
                    ? "border-b-4 mx-auto underline-offset-2px mx:auto border-orange-700"
                    : ""
                }`}
                style={{
                  active: "underline",
                }}
              >
                Home
              </a>

              <a
                href="#overview"
                onClick={() => setActiveTabMenu("overview")}
                className={`text-white px-3 py-2 hover:text-orange-400 ${
                  activeTabMenu === "overview"
                    ? "border-b-4 text-center underline-offset-2px mx:auto border-orange-700"
                    : ""
                }`}
              >
                Overview
              </a>
              <a
                href="#pricing"
                onClick={() => setActiveTabMenu("pricing")}
                className={`text-white px-3 py-2 hover:text-orange-400 ${
                  activeTabMenu === "pricing"
                    ? "border-b-4 text-center underline-offset-3px mx:auto border-orange-700"
                    : ""
                }`}
              >
                Pricing
              </a>
              <a
                href="#features"
                onClick={() => setActiveTabMenu("features")}
                className={`text-white px-3 py-2 hover:text-orange-400 ${
                  activeTabMenu === "features"
                    ? "border-b-4 mx:auto text-center underline-offset-3px border-orange-700"
                    : ""
                }`}
              >
                Features
              </a>
              <a
                href="/about-us"
                onClick={() => setActiveTabMenu("aboutus")}
                className={`text-white px-3 active:border-b-4 mx-auto underline-offset-2px mx:auto border-orange-700 py-2 hover:text-orange-400 ${
                  activeTabMenu === "aboutus"
                    ? "border-b-4 mx-auto underline-offset-2px mx:auto border-orange-700"
                    : ""
                }`}
                style={{
                  active: "underline",
                }}
              >
                About Us
              </a>
              <a
                href="/contact-us"
                onClick={() => setActiveTabMenu("contactus")}
                className={`text-white px-3 active:border-b-4 mx-auto underline-offset-2px mx:auto border-orange-700 py-2 hover:text-orange-400 ${
                  activeTabMenu === "contactus"
                    ? "border-b-4 mx-auto underline-offset-2px mx:auto border-orange-700"
                    : ""
                }`}
                style={{
                  active: "underline",
                }}
              >
                Contact Us
              </a>
              <a
                href="#login"
                onClick={(e) => {
                  setActiveTabMenu("login");
                  handleSubmit(e);
                }}
                className={`text-white px-3 py-2 hover:text-orange-400 ${
                  activeTabMenu === "login"
                    ? "border-b-4 mx:auto text-center underline-offset-3px border-orange-700"
                    : ""
                }`}
              >
                Login
              </a>
            </div>
            <div className="justify-content text-left flex items-center relative">
              <FaCartShopping
                className="cursor-pointer"
                size={46}
                width={24}
                onClick={() => navigate("/payment")}
              />

              {/* Circle for displaying the number of items */}
              <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                {/* Replace 3 with your dynamic item count */}
                {totalbagItem}
              </div>
            </div>
          </motion.div>
          <div
            className={`${
              isMenuOpen ? "block" : "hidden"
            } absolute top-0 right-0 w-[50%] bg-slate-800 text-blue text-xl font-bold py-2 px-4 rounded-lg m-2 flex space-y-2`}
          >
            <div className="flex flex-col">
              <a
                href="#"
                onClick={() => {
                  setActiveTabMenu("#");
                  setIsMenuOpen(false);
                }}
                className={`text-white px-3 py-2 hover:bg-slate-400 hover:rounded-lg hover:w-[100%] ${
                  activeTabMenu === "#"
                    ? "border-b-4 mx-auto bg-orange-600 w-[100%] rounded-lg border-orange-400"
                    : ""
                }`}
              >
                Home
              </a>
              <a
                href="#overview"
                onClick={() => {
                  setActiveTabMenu("overview");
                  setIsMenuOpen(false);
                }}
                className={`text-white px-3 py-2 hover:bg-slate-400 hover:rounded-lg hover:w-[100%] ${
                  activeTabMenu === "overview"
                    ? "border-b-4 bg-orange-500 rounded-lg border-orange-700 shadow-md"
                    : ""
                }`}
              >
                Overview
              </a>
              <a
                href="#pricing"
                onClick={() => {
                  setActiveTabMenu("pricing");
                  setIsMenuOpen(false);
                }}
                className={`text-white px-3 py-2 hover:bg-slate-400 hover:rounded-lg hover:w-[100%] ${
                  activeTabMenu === "pricing"
                    ? "border-b-4 mx:auto bg-orange-600 w-[100%] rounded-lg border-orange-700"
                    : ""
                }`}
              >
                Pricing
              </a>
              <a
                href="#features"
                onClick={() => {
                  setActiveTabMenu("features");
                  setIsMenuOpen(false);
                }}
                className={`text-white px-3 py-2 hover:bg-slate-400 hover:rounded-lg hover:w-[100%] ${
                  activeTabMenu === "features"
                    ? "border-b-4 mx:auto bg-orange-600 w-[100%] rounded-lg border-orange-700"
                    : ""
                }`}
              >
                Features
              </a>
              <a
                href="/Signup"
                onClick={() => {
                  setActiveTabMenu("login");
                  setIsMenuOpen(false);
                }}
                className={`text-white px-3 py-2 hover:bg-slate-400 hover:rounded-lg hover:w-[100%] ${
                  activeTabMenu === "login"
                    ? "border-b-4 mx:auto bg-orange-600 w-[100%] rounded-lg border-orange-700"
                    : ""
                }`}
              >
                Login
              </a>
            </div>
            <div
              className="flex -top-1 right-0 text-white absolute hover:cursor-pointer hover:bg-slate-500 hover:rounded-lg"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <IoMdClose size={34} className="justify-end" />
            </div>
          </div>
          {/* Navbar Menu */}

          {/* Hero Section */}
          <motion.div
            id="home"
            style={{
              alignItems: "center",
              width: "100%",
            }}
            className="text-center text-white xs:w-[50%] xs:justify-center xs:text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
          >
            <h1 className="text-4xl sm:text-2xl md:text-4xl sm:justify-center font-weight-700 font-bold text-italic py-3 mt-3">
              <span className="">The Dashboard to </span>
              <br />
              <span className="">Manage All Your Projects </span>
            </h1>
            <p className="text-lg text-slate-200 text-italic sm:text-xl mt-2">
              3IPOS is used by several componenets to manage their projects.
            </p>

            {/* Buttons */}
            <motion.div
              className="flex gap-3 justify-center my-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 2 }}
            >
              <button
                type="button"
                className="text-white hover:scale-[1.2] sm::hover:scale-0 shadow-md bg-orange-700 px-6 py-3 rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300"
                onClick={scrollToSectionPricing}
              >
                VIEW PLANS
              </button>
              <button
                onClick={handleSubmit}
                className="text-white hover:scale-[1.2] sm::hover:scale-0 shadow-md bg-black px-6 py-3 rounded-lg"
              >
                FREE DEMO
              </button>
              <button
                type="button"
                className="text-white hover:scale-[1.2] sm::hover:scale-0 shadow-md bg-orange-800 px-6 py-3 rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300"
                onClick={handleSubmit}
              >
                NEW USER
              </button>
            </motion.div>

            {/* end of buttons */}

            {/* Dashboard Section */}
            <motion.div
              className="div"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.9, duration: 1.6, stiffness: 120 }}
            >
              <div className="container mx-auto w-full md:w-[32rem] sm:w-[28rem] lg:w-[45rem] lg:mt-[5rem] sm:mt-[7rem] xs:mt-[6rem] p-1 rounded-lg justify-items-center hover:cursor-pointer hover:scale-105 xl:w-[52rem]">
                <div
                  id="carouselExampleControls"
                  className="carousel slide p-2 bg-slate-100 rounded-lg"
                  data-bs-ride="carousel"
                >
                  <div className="carousel-inner">
                    <div
                      className="carousel-item active"
                      data-bs-interval="2000"
                    >
                      <img
                        className="w-full rounded-lg shadow-lg "
                        src="./dashboard3new.png"
                        alt="Dashboard Image"
                      />
                    </div>
                    <div className="carousel-item" data-bs-interval="2000">
                      <img
                        className="w-full rounded-lg shadow-lg"
                        src="./dashboard4.png"
                        alt="iPad Image"
                      />
                    </div>
                    <div className="carousel-item" data-bs-interval="3000">
                      <img
                        className="w-full rounded-lg shadow-lg"
                        src="./dashboard.png"
                        alt="RB 1410 Image"
                      />
                    </div>
                    <div className="carousel-item" data-bs-interval="3000">
                      <img
                        className="w-full rounded-lg shadow-lg"
                        src="./dashboard2.png"
                        alt="RB 1410 Image"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                id="overview"
                className="text-center my-auto font-extrabold text-black xs:pt-2 lg:py-auto sm:pb-0 sm:pt-5 lg:text-2xl lg:text-nowrap md:text-2xl sm:text-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
              >
                {" "}
                {/* <br /> */}
                {/* <br /> */}
                3IPOS is Incredibly Powerful and Easy to Use
              </motion.div>
            </motion.div>
            {/* end of dashboard   */}
          </motion.div>
          {/* end of hero */}
          {/* </motion.div> */}

          <div className="mt-20 lg:mb-11 sm:mb-[2rem] sm:mt-0 xs:mt-0 xs:mb-[0px] md:mb-[4rem]">
            {/* <br /> */}
            {/* <br /> */}
            {/* <br /> */}
          </div>

          <motion.div
            id="features"
            className="align-items-start justify-content-center mt-[4rem] lg:mt-[9rem] md:mt-[5rem] sm:mt-[4px] flex flex-col bg-slate-300 w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1.5 }}
          >
            <section className="section bg-slate-300 from-gray-100 via-white to-gray-100 py-12 lg:py-20">
              <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                  {/* Image Section */}
                  <div className="lg:w-1/2 flex justify-center">
                    <img
                      className="w-full max-w-md lg:max-w-lg object-contain animate-fade-up hover:cursor-pointer sm:hover:scale-105 lg:hover:scale-120"
                      src="/dashboard2.png"
                      alt="Request Portal"
                    />
                  </div>
                  {/* Text Content */}
                  <div className="lg:w-1/2 text-center lg:text-left">
                    <h2
                      className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6 animate-fade-up"
                      style={{ animationDelay: "0ms" }}
                    >
                      Admin Mobile App
                    </h2>
                    <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Officia nihil placeat cupiditate maiores dolores vel
                      officiis totam assumenda. Atque placeat autem at
                      reiciendis pariatur esse hic tenetur error nihil vero.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            {/* contents 2 Start*/}
            <section className="section w-full bg-gradient-to-b from-gray-100 via-white to-gray-100 py-12 lg:py-20">
              <div className="container mx-auto px-6 lg:px-12">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 2 }}
                  className="flex flex-col lg:flex-row items-center justify-between gap-12"
                >
                  {/* Text Content */}
                  <div className="lg:w-1/2 text-center lg:text-left">
                    <h2
                      className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6 animate-fade-up"
                      style={{ animationDelay: "0ms" }}
                    >
                      Technician Mobile App
                    </h2>
                    <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Officia nihil placeat cupiditate maiores dolores vel
                      officiis totam assumenda. Atque placeat autem at
                      reiciendis pariatur esse hic tenetur error nihil vero.
                    </p>
                  </div>

                  {/* Image Section */}
                  <div className="lg:w-1/2 flex justify-center">
                    <img
                      className="w-full max-w-md lg:max-w-lg object-contain animate-fade-up hover:cursor-pointer sm:hover:scale-105 lg:hover:scale-120"
                      src="/dashboard2.png"
                      alt="Request Portal"
                    />
                  </div>
                </motion.div>
              </div>
            </section>
            {/* contents 2 End*/}

            {/* contents 3 Start*/}
            <section className="section w-full bg-slate-300 from-gray-100 via-white to-gray-100 py-12 lg:py-20">
              <div className="container mx-auto px-6 lg:px-12">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.7, duration: 2 }}
                  className="flex flex-col lg:flex-row items-center justify-between gap-12"
                >
                  {/* Image Section */}
                  <div className="lg:w-1/2 flex justify-center">
                    <img
                      className="w-full max-w-md lg:max-w-lg object-contain animate-fade-up hover:cursor-pointer sm:hover:scale-105 lg:hover:scale-120"
                      src="/dashboard2.png"
                      alt="Request Portal"
                    />
                  </div>
                  {/* Text Content */}
                  <div className="lg:w-1/2 text-center lg:text-left">
                    <h2
                      className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6 animate-fade-up"
                      style={{ animationDelay: "0ms" }}
                    >
                      System Dashboard
                    </h2>
                    <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Officia nihil placeat cupiditate maiores dolores vel
                      officiis totam assumenda. Atque placeat autem at
                      reiciendis pariatur esse hic tenetur error nihil vero.
                    </p>
                  </div>
                </motion.div>
              </div>
            </section>
            {/* contents 3 end*/}

            {/* contents 4 Start*/}
            <section className="section w-full bg-gradient-to-b from-gray-100 via-white to-gray-100 py-12 lg:py-20">
              <div className="container mx-auto px-6 lg:px-12">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.9, duration: 2 }}
                  className="flex flex-col lg:flex-row items-center justify-between gap-12"
                >
                  {/* Text Content */}
                  <div className="lg:w-1/2 text-center lg:text-left">
                    <h2
                      className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6 animate-fade-up"
                      style={{ animationDelay: "0ms" }}
                    >
                      Customer Mobile App
                    </h2>
                    <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Officia nihil placeat cupiditate maiores dolores vel
                      officiis totam assumenda. Atque placeat autem at
                      reiciendis pariatur esse hic tenetur error nihil vero.
                    </p>
                  </div>

                  {/* Image Section */}
                  <div className="lg:w-1/2 flex justify-center">
                    <img
                      className="w-full max-w-md lg:max-w-lg object-contain animate-fade-up hover:cursor-pointer sm:hover:scale-105 lg:hover:scale-120"
                      src="/dashboard2.png"
                      alt="Request Portal"
                    />
                  </div>
                </motion.div>
              </div>
            </section>
            {/* contents 4 end*/}

            {/* contents 5 Start*/}
            <section className="section w-full bg-slate-300 from-gray-100 via-white to-gray-100 py-12 lg:py-20">
              <div className="container mx-auto px-6 lg:px-12">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.1, duration: 2 }}
                  className="flex flex-col lg:flex-row items-center justify-between gap-12"
                >
                  {/* Image Section */}
                  <div className="lg:w-1/2 flex justify-center">
                    <img
                      className="w-full max-w-md lg:max-w-lg object-contain animate-fade-up hover:cursor-pointer sm:hover:scale-105 lg:hover:scale-120"
                      src="/dashboard2.png"
                      alt="Request Portal"
                    />
                  </div>
                  {/* Text Content */}
                  <div className="lg:w-1/2 text-center lg:text-left">
                    <h2
                      className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6 animate-fade-up"
                      style={{ animationDelay: "0ms" }}
                    >
                      Inventory Sales Purchase
                    </h2>
                    <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Officia nihil placeat cupiditate maiores dolores vel
                      officiis totam assumenda. Atque placeat autem at
                      reiciendis pariatur esse hic tenetur error nihil vero.
                    </p>
                  </div>
                </motion.div>
              </div>
            </section>
            {/* contents 5 End*/}

            {/* contents 6 Start*/}
            <section className="section w-full bg-gradient-to-b from-gray-100 via-white to-gray-100 py-12 lg:py-20">
              <div className="container mx-auto px-6 lg:px-12">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.2, duration: 2 }}
                  className="flex flex-col lg:flex-row items-center justify-between gap-12"
                >
                  {/* Text Content */}
                  <div className="lg:w-1/2 text-center lg:text-left">
                    <h2
                      className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6 animate-fade-up"
                      style={{ animationDelay: "0ms" }}
                    >
                      Full System On Server
                    </h2>
                    <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Officia nihil placeat cupiditate maiores dolores vel
                      officiis totam assumenda. Atque placeat autem at
                      reiciendis pariatur esse hic tenetur error nihil vero.
                    </p>
                  </div>

                  {/* Image Section */}
                  <div className="lg:w-1/2 flex justify-center">
                    <img
                      className="w-full max-w-md lg:max-w-lg object-contain animate-fade-up hover:cursor-pointer sm:hover:scale-105 lg:hover:scale-120"
                      src="/dashboard2.png"
                      alt="Request Portal"
                    />
                  </div>
                </motion.div>
              </div>
            </section>
            {/* contents 6 end*/}
          </motion.div>

          {/* other contents */}

          {/* other contents */}

          {/* Gradient Section */}
          <motion.div
            className="mb-4 rounded-lg p-4"
            style={{
              background: "linear-gradient(to top, #333333 0%, #000000 100%)",
              clipPath:
                "polygon(-100% 0%, 100% 0%, 100% 90%, 50% 90%, -10% 140%)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 4 }}
          >
            {/*
             */}
            {/* img> */}
            <div className="row justify-content-center pb-md-5 mb-md-5 text-white">
              <img
                className="img-fluid position-absolute sm:w-[60%] d-xs-none d-sm-none d-lg-block d-md-block sm:absolute sm:pt-10 sm:mt-10 sm:justify-start lg:block lg:w-[40%] d-lg-block col-lg-6 appear-animation ls-is-cached lazyloaded animated appear-animation-visible fadeInUpShorter"
                data-appear-animation="fadeInUpShorter"
                data-appear-animation-delay={300}
                data-appear-animation-duration={750}
                src="/laptop.png"
                data-src="/laptop.png"
                alt="Performance on Laptop"
                height={97}
                style={{
                  display: "block",
                  // top: "-10px",
                  left: 90,
                  animationDelay: "300ms",
                }}
              />
              <div className="col-md-7 lg:mt-5 pt-4 offset-lg-5 pb-md-5 mb-md-5">
                <h2
                  className="font-bolder text-3xl appear-animation mb-3 animated appear-animation-visible fadeInUpShorter"
                  data-appear-animation="fadeInUpShorter"
                  data-appear-animation-delay={200}
                  data-appear-animation-duration={750}
                  style={{ animationDelay: "200ms" }}
                >
                  Top Performance
                </h2>
                <p
                  className="custom-text-color-1 lg:text-lg color-inherit mb-4 pb-lg-2 appear-animation animated appear-animation-visible fadeInUpShorter"
                  data-appear-animation="fadeInUpShorter"
                  data-appear-animation-delay={400}
                  data-appear-animation-duration={750}
                  style={{ animationDelay: "400ms" }}
                >
                  3iPOS has high performance base, all structure are focusing on
                  performance as main point.
                </p>
              </div>
              <div className="row align-items-center pb-md-5 mb-md-5">
                <div className="col-12 col-md-7 text-start mt-5 pt-5">
                  <h2
                    className=" text-3xl text-md-6 text-lg-9 pt-5 pt-md-4 mt-5 mb-lg-3 mb-2 appear-animation animated appear-animation-visible fadeInUpShorter"
                    data-appear-animation="fadeInUpShorter"
                    data-appear-animation-delay={200}
                    data-appear-animation-duration={750}
                    style={{ animationDelay: "200ms" }}
                  >
                    Works Perfectly on{" "}
                    <span className="highlighted-word highlighted-word-animation-1 highlighted-word-animation-1-no-rotate alternative-font-4 font-weight-bold">
                      {" "}
                      Any{" "}
                    </span>{" "}
                    Device!
                  </h2>
                  <p
                    className="custom-text-color-1 text-lg color-inherit appear-animation animated appear-animation-visible fadeInUpShorter"
                    data-appear-animation="fadeInUpShorter"
                    data-appear-animation-delay={400}
                    data-appear-animation-duration={750}
                    style={{ animationDelay: "400ms" }}
                  >
                    We believe you will face lots of traffic from mobile device
                    users not only from desktop or laptop users. 3iPOS is the
                    best solution for you, works fine on any screen resolutions
                    and mobile devices. Try 3iPOS and see how it works!
                  </p>
                </div>
                <div className="col-5 d-none d-md-block">
                  <div
                    className="text-end me-3 me-lg-5 ms-auto mb-4 appear-animation animated fadeInLeftShorter appear-animation-visible"
                    data-appear-animation="fadeInLeftShorter"
                    data-appear-animation-delay={600}
                    data-appear-animation-duration={750}
                    style={{ maxWidth: 244, animationDelay: "600ms" }}
                    data-plugin-options="{'accY': -100}"
                  >
                    <img
                      className="img-fluid ls-is-cached d-xs-none lazyloaded"
                      src="/iphone.png"
                      data-src="/iphone.png"
                      width={244}
                      height={228}
                      alt="Performance on Mobile"
                    />
                  </div>
                  <img
                    className="img-fluid appear-animation z-index-1 position-relative  animated appear-animation-visible lazyloaded fadeInRightShorter"
                    data-appear-animation="fadeInRightShorter"
                    data-appear-animation-delay={800}
                    data-appear-animation-duration={750}
                    src="/ipad.png"
                    data-src="assets/front/img/landing/porto_ipad.png"
                    width={437}
                    height={241}
                    alt="Performance on Tablet"
                    style={{ marginBottom: "-10%", animationDelay: "800ms" }}
                  />
                </div>
              </div>
            </div>

            <div className="section-funnel-layer-bottom">
              <div className="section-funnel-layer bg-light" />
              <div className="section-funnel-layer bg-light" />
            </div>
          </motion.div>

          {/* Pricing Section */}
          <div
            id="pricing1"
            className="pricing pt-9 mt-9 justify-center text-center overflow-x-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 3 }}
            >
              {/* Pricing Section */}
              <section
                className="section section-height-3 bg-transparent m-0 border-0 overflow-x-auto"
                id="pricing"
              >
                <div className="container-fluid md:h-[20%] sm:h-auto px-4 sm:px-2">
                  <div className="row py-2">
                    <div className="col text-center">
                      <h2 className="text-gray-800 font-semibold px-3 py-2 sm:text-xl md:text-3xl mb-1">
                        Pricing
                      </h2>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="tableContainer w-full max-w-7xl mx-auto">
                    {/* Tabs */}
                    <ul className="nav nav-tabs lg:grid-cols-8 text-center px-3 sm:justify-start md:justify-center lg:justify-center font-bold rounded-lg shadow-md lg:text-xl hover:text-orange-500  bg-gray-50 lg:w-full">
                      {Object.keys(tabPrices).map((tab, index) => (
                        <span
                          className={`active nav-item border-none px-2 py-2 md:text-xl hover:border-none text-gray-500 font-bold ${
                            activeTab === tab ? "active" : ""
                          } `}
                          key={index}
                        >
                          <a
                            href={`#${index}`}
                            className={`nav-link lg:text-xl text-italic  hover:border-none hover:text-white hover:bg-orange-500 hover:font-bold text-gray-500 active:bg-orange-500 focus:bg-orange-500 focus:outline-none focus:text-white font-bold ${
                              activeTab === tab
                                ? "bg-orange-500 text-white font-bold"
                                : ""
                            }`}
                            onClick={() => handleTabClick(tab)}
                          >
                            {tab}
                          </a>
                        </span>
                      ))}
                    </ul>

                    {/* Pricing Table */}
                    <div className="pricing-table grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-8 gap-4 px-2 md:px-14">
                      <div className="heading col-span-2 sm:col-span-2 lg:col-span-10 md:col-span-8 text-center mb-6">
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{
                            duration: 1.5,
                            delay: 0.3,
                            type: "spring",
                          }}
                          className="overflow-x-auto px-4 sm:px-2"
                        >
                          <table className="w-full mt-3 min-w-full overflow-x-auto">
                            <thead className="border shadow-md px-1 rounded-lg bg-black text-white">
                              <tr>
                                <th className="text-center border justify-items-center md:text-lg lg:text-xl">
                                  Price (₹)
                                </th>
                                {data.map((item, index) => (
                                  <th
                                    key={index}
                                    className="text-center px-3 py-2 border md:text-lg lg:text-xl"
                                  >
                                    {item.name}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="border">
                              {/* Prices Row */}
                              <tr className="border md:text-xl lg:text-xl">
                                <td className="text-center border sm:py-2 sm:px-1 py-3 px-2">
                                  Price
                                </td>
                                {currentPrices.map((price, index) => (
                                  <td
                                    key={index}
                                    className="text-center text-orange-600 font-bold border text-italic md:text-xl lg:text-xl"
                                  >
                                    {price}
                                  </td>
                                ))}
                              </tr>

                              {/* Features List */}
                              {featuresList.map((feature, index) => (
                                <tr key={index} className="border">
                                  <td className="text-left md:px-4 sm:px-2 md:py-3 sm:py-2 text-italic font-semibold">
                                    {feature}
                                  </td>
                                  {data.map((item, dataIndex) => (
                                    <td key={dataIndex} className="border">
                                      {item.features[index] ? (
                                        <span className="text-orange-600 flex text-center justify-center">
                                          <FaCheck className="" />
                                        </span>
                                      ) : (
                                        <span className="text-red-500 flex text-center justify-center">
                                          <FaMinus className="" />
                                        </span>
                                      )}
                                    </td>
                                  ))}
                                </tr>
                              ))}

                              {/* No of Licenses Row */}
                              <tr>
                                <td className="md:px-4 sm:px-3 text-left font-semibold">
                                  No of Licenses
                                </td>
                                {data.map((item, index) => (
                                  <td
                                    key={index}
                                    className="text-center border py-3 px-4 text-lg text-italic font-semibold text-red-600"
                                  >
                                    {item.license}
                                  </td>
                                ))}
                              </tr>

                              {/* Sign Up Button Row */}
                              <tr>
                                <td className="border"></td>
                                {data.map((item, index) => (
                                  <td
                                    key={index}
                                    className="text-center md:px-5 md:py-3 sm:py-3 align-middle border sm:px-3 lg:px-5"
                                  >
                                    <button
                                      className="bg-slate-200 shadow-md text-gray-500 md:px-4 md:text-lg font-bold md:py-2 px-3 sm:py-3 sm:px-4 rounded hover:bg-orange-600 hover:text-white active:bg-orange-500 focus:bg-orange-500 focus:outline-none focus:text-white whitespace-nowrap"
                                      onClick={() => {
                                        console.log("clicked Item: ", item);
                                        dispatch(
                                          dataAction.addInitialData(item)
                                        );
                                        dispatch(
                                          tabPricesAction.addInitialData(
                                            currentPrices
                                          )
                                        );

                                        console.log(
                                          "Current Package Price: ",
                                          currentPrices
                                        );
                                        dispatch(
                                          tabPricesAction.addInitialData(
                                            currentPrices
                                          )
                                        );
                                        setBagItem(bagItem + 1);
                                        console.log("No of Packages:", bagItem);
                                        dispatch(
                                          bagAction.addInitialData(bagItem)
                                        );
                                        toast("Successfully Added");
                                        // navigate("/Signup");
                                      }}
                                    >
                                      Add to Cart
                                    </button>
                                  </td>
                                ))}
                              </tr>
                            </tbody>
                          </table>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <Pricing />
            </motion.div>
          </div>
          {/* end of pricing section */}
          {/* Footer Section */}
          <motion.div
            className="footer bg-gray-200 w-screen rounded-lg mt-4 py-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="container-fluid ">
              <div className="logo flex flex-col mx:auto space-x-2 md:px-[8rem] w-screen sm:flex-row  md:flex-row md:space-x-3 sm:space-x-6 items-center md:items-center xs:justify-content-center mb-8">
                <img
                  src="./logo.png"
                  alt="Logo"
                  className="h-[40px] lg:h-[56px] md:h-[52px] sm:h-[48px]  mb-4 sm:mb-0  hover:cursor-pointer hover:scale-105"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }
                />
                {/* <div className="footer-links flex flex-wrap xs:flex-row xs:flex-wrap xs:w-[30%] xs:space-x-3 sm:w-[60%] sm:flex sm:flex-row sm:flex-wrap sm:space-x-5 sm:justify-content md:w-[50%] md:flex-row md:flex-wrap md:space-x-3 lg:w-[35%] xl:w-[25%]  lg:space-x-4 ">
                  {[
                    "INTRO",
                    "FEATURES",
                    "OVERVIEW",
                    "PRICING",
                    "FAQS",
                    "PRIVACY POLICY",
                    "TERMS AND CONDITION",
                    // "LOGIN",
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="footer-link-item  mt-2 sm:mt-0 ml-4 sm:ml-6 xs:ml-3 md:ml-4  hover:cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      {}

                      <span
                        className={`active ${
                          footerTab === item ? "text-orange-800" : ""
                        }`}
                      >
                        <span className="text-orange-600 text-xl font-bold mr-1">
                          &nbsp; &gt;
                        </span>
                        <span
                          onClick={() => {
                            {
                              index < 5
                                ? window.scrollTo({
                                    top: 0,
                                    behavior: "smooth",
                                  })
                                : navigate(`/${{ item }}`);
                            }
                          }}
                          className="text-gray-900 font-bold hover:text-orange-700 cursor-pointer transition duration-200"
                        >
                          {item}
                        </span>
                      </span>
                    </motion.div>
                  ))}
                </div> */}

                <div className="footer-links flex flex-wrap justify-center xs:w-[30%] sm:w-[60%] md:w-[50%] lg:w-[35%] xl:w-[25%] space-x-3">
                  {[
                    "INTRO",
                    "FEATURES",
                    "OVERVIEW",
                    "PRICING",
                    "FAQS",
                    "PRIVACY POLICY",
                    "TERMS AND CONDITION",
                    "REFUNDS",
                    "CANCELLATION",
                    "CONTACT US",
                    "ABOUT US",
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="footer-link-item mt-2 sm:mt-0 hover:cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span
                        className={`flex items-center ${
                          footerTab === item
                            ? "text-orange-800"
                            : "text-gray-900"
                        }`}
                      >
                        <span className="text-orange-600 text-xl font-bold mr-1">
                          &gt;
                        </span>
                        <span
                          onClick={() => {
                            index < 5
                              ? window.scrollTo({ top: 0, behavior: "smooth" })
                              : navigate(
                                  `/${item.toLowerCase().replace(/\s+/g, "-")}`
                                );
                          }}
                          className="font-bold hover:text-orange-700 cursor-pointer transition duration-200"
                        >
                          {item}
                        </span>
                      </span>
                    </motion.div>
                  ))}
                </div>
                {/* ); */}
                {/* }; */}
              </div>

              {/* Footer Bottom Section */}
              <motion.div
                className="border-t border-gray-900 pt-2 text-center mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-700 text-italic">
                  &copy; 2024 Your Company. All rights reserved.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Footer Bottom */}

          {/* testing the code */}
        </motion.div>
      </motion.div>
    </>
  );
};

export default Navbar;
