import { createSlice } from "@reduxjs/toolkit";

const bagSlice = createSlice({
  name: "bag",
  initialState: 0,
  reducers: {
    addInitialData: (state, action) => {
      console.log("bag slice", action.payload);
      return action.payload;
    },
  },
});

export const bagAction = bagSlice.actions;

export default bagSlice;
