import { createSlice} from "@reduxjs/toolkit";

const tabPricesSlice=createSlice({
  name:'tabPrices',
  initialState:[],
  reducers:{
    addInitialData:(state,action)=>{
      console.log("tabPrices slice",action.payload);
       // Check if payload is an array
       if (Array.isArray(action.payload)) {
        // Append to existing state
        return [...state, ...action.payload];
      } else {
        // Handle single object or non-array case
        return [...state, action.payload];
      }
    }
  }
});

export const tabPricesAction=tabPricesSlice.actions;

export default tabPricesSlice;