import { createSlice} from "@reduxjs/toolkit";

const QuoteSlice=createSlice({
  name:'Quotes',
  initialState:[],
  reducers:{
    addInitialQuotes:(state,action)=>{
      console.log("store..,.",action.payload);
      return action.payload;
      // return { ...state, ...action.payload }; 

    }
  }
});

export const QuoteAction=QuoteSlice.actions;

export default QuoteSlice;