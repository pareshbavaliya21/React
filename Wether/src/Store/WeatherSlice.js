import { createSlice} from "@reduxjs/toolkit";

const WeatherSlice=createSlice({
  name:'weather',
  initialState:null,
  reducers:{
    addInitialWeather:(state,action)=>{
    console.log("sliceeeee",action.payload);
      return action.payload;
      // return { ...state, ...action.payload }; 

    }
  }
});

export const WeatherSliceAction=WeatherSlice.actions;

export default WeatherSlice;