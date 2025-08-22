import { createSlice} from "@reduxjs/toolkit";

const featuresListSlice=createSlice({
  name:'featuresList',
  initialState:[],
  reducers:{
    addInitialData:(state,action)=>{
      console.log("featuresList slice",action.payload);
      return action.payload;
    }
  }
});

export const featuresListAction=featuresListSlice.actions;

export default featuresListSlice;