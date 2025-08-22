import { configureStore } from "@reduxjs/toolkit";
import QuoteSlice from "./QuoteSlice";

const MainStore = configureStore({
  reducer:{
    Quotes:QuoteSlice.reducer
  }
})
export default MainStore;