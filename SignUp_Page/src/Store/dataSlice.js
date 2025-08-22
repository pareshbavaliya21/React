import { createSlice } from "@reduxjs/toolkit";

const dataSlice = createSlice({
  name: "data",
  initialState: [], // Initial state is an empty array
  reducers: {
    addInitialData: (state, action) => {
      // Check if payload is an array
      if (Array.isArray(action.payload)) {
        console.log("Adding array data to state", action.payload);
        // Append array elements to existing state using push (mutable update)
        action.payload.forEach((item) => state.push(item));
      } else {
        console.log("Adding single data to state", action.payload);
        // Add single item to state
        state.push(action.payload);
      }
    },
  },
});

export const dataAction = dataSlice.actions;

export default dataSlice;
