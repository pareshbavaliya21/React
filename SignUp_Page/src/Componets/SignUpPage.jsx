import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate from react-router-dom
import styles from "./SignUpPage.module.css";
import {
  TextField,
  Box,
  Button,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
} from "@mui/material"; // Import MUI components
import {
  FaUser,
  FaEnvelope,
  FaBookOpen,
  FaMapMarkerAlt,
  FaCity,
  FaGlobe,
  FaLock,
  FaPhoneAlt,
} from "react-icons/fa";
import Pricing from "./Pricing";
import { useDispatch } from "react-redux";
import { signupPageDataAction } from "../Store/signupPageDataSlice";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    personName: "",
    email: "",
    gstnum: "",
    mobileNumber: "",
    alternatePhoneNumber: "",
    password: "",
    confirmPassword: "",
    address: "",
    pincode: "",
    province: "",
    city: "",
    country: "",
    state: "",
  });

  const [errors, setErrors] = useState({});
  // const [location, setLocation] = useState({
  //   city: "",
  //   state: "",
  //   province: "",
  //   country: "",
  // });

  const navigate = useNavigate(); // Initialize the navigate function

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePincodeChange = async (e) => {
    const enteredPincode = e.target.value;
    setFormData({ ...formData, pincode: enteredPincode });

    if (enteredPincode.length === 6) {
      try {
        const response = await axios.get(
          `https://app.zipcodebase.com/api/v1/search`,
          {
            params: {
              apikey: "14e987d0-c380-11ef-a2ab-d3578c5b8510",
              codes: enteredPincode,
              country: "IN",
            },
          }
        );

        const data = response.data.results[enteredPincode][0];
        setFormData({
          city: data.city,
          state: data.state,
          province: data.province,
          country: "India",
        });
      } catch (error) {
        console.error("Error fetching location data:", error);
        alert("Unable to fetch location data. Please try again.");
      }
    }
  };

  const validateForm = () => {
    let validationErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    // const gstRegex = /d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}/;
    const gstRegex =
      /^[A-Z]{2}[0-9]{4}[A-Z]{5}[0-9]{3}[A-Z|0-9]{1}[Z|0-9A-Z]{1}[A-Z0-9]{1}$/;

    if (!formData.companyName.trim()) {
      validationErrors.companyName = "Company Name is required.";
    }

    if (!formData.personName.trim()) {
      validationErrors.personName = "Person Name is required.";
    }

    if (!formData.email.trim()) {
      validationErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      validationErrors.email = "Invalid email format.";
    }

    if (!formData.gstnum.trim()) {
      validationErrors.email = "Please Enter your gst number.";
    } else if (!gstRegex.test(formData.gstnum)) {
      validationErrors.gstnum = "Invalid GST format.";
    }

    if (!formData.mobileNumber.trim()) {
      validationErrors.mobileNumber = "Mobile Number is required.";
    } else if (!phoneRegex.test(formData.mobileNumber)) {
      validationErrors.mobileNumber = "Invalid Mobile Number.";
    }

    if (!formData.password) {
      validationErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      validationErrors.password = "Password must be at least 6 characters.";
    }

    if (formData.password !== formData.confirmPassword) {
      validationErrors.confirmPassword = "Passwords do not match.";
    }

    if (!formData.address?.trim()) {
      validationErrors.address = "Address is required.";
    }

    if (!formData.pincode?.trim()) {
      validationErrors.pincode = "Pincode is required.";
    } else if (formData.pincode.length !== 6) {
      validationErrors.pincode = "Pincode must be 6 digits.";
    }

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form Submitted Successfully", formData);
      alert("Account created successfully!");
      dispatch(signupPageDataAction.addInitialData(formData));
      // Redirect to Pricing page after successful form submission
      navigate("/Pricing"); // This will redirect the user to the Pricing page
    } else {
      console.log("Validation errors:", errors);
    }
  };

  return (
    <div className={styles.container}>
      {/* <div className={styles.imageContainer}>
        <img
          src="https://img.lovepik.com/background/20211029/medium/lovepik-waterfall-scenery-mobile-wallpaper-background-image_400251409.jpg"
          alt="Signup"
          className={styles.image}
        />
      </div>
      <div className={styles.formContainer}> */}
      <h1 className={styles.title}>
        <img src="logo.png"></img>
      </h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        {/* Company Name */}
        <div className={styles.inputGroup}>
          {/* <label for="companyName">
            <FaUser className={styles.subicon} for="companyName" />
          </label> */}
          <FaUser className={styles.subicon} for="companyName" />
          {/* <Box component="div" sx={{ width: "100%", marginBottom: "15px" }}> */}
          <TextField
            fullWidth
            className="focus:outline-none"
            id="companyName"
            name="companyName"
            label="Company Name"
            variant="outlined"
            onChange={handleInputChange}
            value={formData.companyName}
            error={!!errors.companyName}
            helperText={errors.companyName}
          />
          <FaUser className={styles.subicon} />
          <TextField
            fullWidth
            id="personName"
            name="personName"
            label="Person Name"
            variant="outlined"
            onChange={handleInputChange}
            value={formData.personName}
            error={!!errors.personName}
            helperText={errors.personName}
          />

          {/* </Box> */}
        </div>

        {/* Person Name */}
        {/* <div className={styles.inputGroup}>
          <FaUser className={styles.icon} />
          <TextField
            fullWidth
            id="personName"
            name="personName"
            label="Person Name"
            variant="outlined"
            onChange={handleInputChange}
            value={formData.personName}
            error={!!errors.personName}
            helperText={errors.personName}
          />
        </div> */}
        {/* Email */}
        <div className={styles.inputGroup}>
          <FaEnvelope className={styles.icon} />
          <TextField
            fullWidth
            id="email"
            name="email"
            label="Email"
            variant="outlined"
            onChange={handleInputChange}
            value={formData.email}
            error={!!errors.email}
            helperText={errors.email}
          />
        </div>

        {/* gst number here */}

        <div className={styles.inputGroup}>
          <FaBookOpen className={styles.icon} />
          <TextField
            fullWidth
            id="gst"
            name="gstnum"
            label="Enter Gst Number"
            variant="outlined"
            onChange={handleInputChange}
            value={formData.gstnum}
            error={!!errors.gstnum}
            helperText={errors.gstnum}
          />
        </div>

        {/* gst number here */}

        {/* Mobile Number */}
        <div className={styles.inputGroup}>
          <FaPhoneAlt className={styles.subicon} />
          <TextField
            fullWidth
            id="mobileNumber"
            name="mobileNumber"
            label="Mobile Number"
            variant="outlined"
            onChange={handleInputChange}
            value={formData.mobileNumber}
            error={!!errors.mobileNumber}
            helperText={errors.mobileNumber}
          />
          <FaPhoneAlt className={styles.subicon} />
          <TextField
            fullWidth
            id="alternatePhoneNumber"
            name="alternatePhoneNumber"
            label="Alternate Mobile Number"
            variant="outlined"
            onChange={handleInputChange}
            value={formData.alternatePhoneNumber}
            // error={!!errors.mobileNumber}
            // helperText={errors.mobileNumber}
          />
        </div>

        {/* Alternate Phone Number */}
        {/* <div className={styles.inputGroup}>
          <FaPhoneAlt className={styles.icon} />
          <TextField
            fullWidth
            id="alternatePhoneNumber"
            name="alternatePhoneNumber"
            label="Alternate Mobile Number"
            variant="outlined"
            onChange={handleInputChange}
            value={formData.alternatePhoneNumber}
            error={!!errors.mobileNumber}
            helperText={errors.mobileNumber}
          />
        </div> */}

        {/* Password */}
        <div className={styles.inputGroup}>
          <FaLock className={styles.subicon} />
          <TextField
            fullWidth
            id="password"
            name="password"
            label="Password"
            variant="outlined"
            type="password"
            onChange={handleInputChange}
            value={formData.password}
            error={!!errors.password}
            helperText={errors.password}
          />
          <FaLock className={styles.subicon} />
          <TextField
            fullWidth
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm Password"
            variant="outlined"
            type="password"
            onChange={handleInputChange}
            value={formData.confirmPassword}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
          />
        </div>

        {/* Confirm Password */}
        {/* <div className={styles.inputGroup}>
          <FaLock className={styles.icon} />
          <TextField
            fullWidth
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm Password"
            variant="outlined"
            type="password"
            onChange={handleInputChange}
            value={formData.confirmPassword}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
          />
        </div> */}

        {/* Address */}
        <div className={styles.inputGroup}>
          <FaMapMarkerAlt className={styles.icon} />
          <TextField
            fullWidth
            id="address"
            name="address"
            label="Address"
            variant="outlined"
            onChange={handleInputChange}
            value={formData.address}
            error={!!errors.address}
            helperText={errors.address}
          />
        </div>

        {/* Pincode */}
        <div className={styles.inputGroup}>
          <FaMapMarkerAlt className={styles.subicon} />
          <TextField
            fullWidth
            id="pincode"
            name="pincode"
            label="Pincode"
            variant="outlined"
            onChange={handlePincodeChange}
            value={formData.pincode}
            error={!!errors.pincode}
            helperText={errors.pincode}
          />
          <FaCity className={styles.subicon} />
          <FormControl fullWidth>
            <InputLabel id="city-select-label">City</InputLabel>
            <Select
              labelId="city-select-label"
              id="city-select"
              value={formData.city}
              label="City"
            >
              <MenuItem value={formData.city}>
                {formData.city || "Select City"}
              </MenuItem>
            </Select>
          </FormControl>
        </div>

        {/* City */}
        {/* <div className={styles.inputGroup}>
         
        </div> */}

        {/* District */}
        {/* <div className={styles.inputGroup}>
          <FaCity className={styles.icon} />
          <FormControl fullWidth>
            <InputLabel id="district-select-label">District</InputLabel>
            <Select
              labelId="district-select-label"
              id="district-select"
              value={province}
              label="District"
            >
              <MenuItem value={province}>{province}</MenuItem>
            </Select>
          </FormControl>
        </div> */}

        {/* State */}
        <div className={styles.inputGroup}>
          <FaCity className={styles.subbicon} />
          <FormControl fullWidth>
            <InputLabel id="district-select-label">District</InputLabel>
            <Select
              labelId="district-select-label"
              id="district-select"
              value={formData.province}
              label="District"
            >
              <MenuItem value={formData.province}>
                {formData.province || "Select District"}
              </MenuItem>
            </Select>
          </FormControl>
          <FaGlobe className={styles.subbicon} />
          <FormControl fullWidth>
            <InputLabel id="state-select-label">State</InputLabel>
            <Select
              labelId="state-select-label"
              id="state-select"
              value={formData.state}
              label="State"
            >
              <MenuItem value={formData.state}>
                {formData.state || "Select State"}
              </MenuItem>
            </Select>
          </FormControl>
          <FaGlobe className={styles.subbicon} />
          <FormControl fullWidth>
            <InputLabel id="country-select-label">Country</InputLabel>
            <Select
              className={styles.select}
              labelId="country-select-label"
              id="country-select"
              value={formData.country}
              label="Country"
            >
              <MenuItem value={formData.country}>
                {formData.country || "Select Country"}
              </MenuItem>
            </Select>
          </FormControl>
        </div>

        {/* Country */}
        {/* <div className={styles.inputGroup}>
          <FaGlobe className={styles.icon} />

          <FormControl fullWidth>
            <InputLabel id="country-select-label">Country</InputLabel>
            <Select
              className={styles.select}
              labelId="country-select-label"
              id="country-select"
              value={country}
              label="Country"
            >
              <MenuItem value={country}>
                {country || "Select State"}
              </MenuItem>
            </Select>
          </FormControl>
        </div> */}

        {/* Submit Button */}
        <button type="submit" className={styles.button}>
          Create Account
        </button>
      </form>
    </div>
    //{" "}
    // </div>
  );
};

export default SignUpPage;
