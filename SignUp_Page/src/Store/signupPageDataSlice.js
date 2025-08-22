import { createSlice } from "@reduxjs/toolkit";

const signupPageDataSlice = createSlice({
  name: "signupPageData",
  initialState: [],
  reducers: {
    addInitialData: (state, action) => {
      console.log("signuppage slice", action.payload);

      // Check if payload is an array
      if (Array.isArray(action.payload)) {
        // Append to existing state
        return [...state, ...action.payload];
      } else {
        // Handle single object or non-array case
        return [...state, action.payload];
      }
    },
  },
});

export const signupPageDataAction = signupPageDataSlice.actions;

export default signupPageDataSlice;
