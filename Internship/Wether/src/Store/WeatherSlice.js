import { createSlice} from "@reduxjs/toolkit";

const WeatherSlice=createSlice({
  name:'weather',
  initialState:null,
  reducers:{
    addInitialWeather:(state,action)=>{
      return action.payload;
      // return { ...state, ...action.payload }; 

    }
  }
});

export const WeatherSliceAction=WeatherSlice.actions;

export default WeatherSlice;