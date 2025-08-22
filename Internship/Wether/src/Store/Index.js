import {configureStore} from "@reduxjs/toolkit";
import fetchStatusSlice from "./fetchStatusSlice";
import WeatherSlice from "./WeatherSlice";

const weatherStore = configureStore({
  reducer:{
    weather:WeatherSlice.reducer,
    fatchstatus:fetchStatusSlice.reducer,
  }
});

export default weatherStore;