import { configureStore } from "@reduxjs/toolkit";
import dataSlice from "./dataSlice";
import featuresListSlice from "./featuresListSlice";
import pricingDataSlice from "./pricingDataSlice";
import signupPageDataSlice from "./signupPageDataSlice";
import tabPricesSlice from "./tabPricesSlice";
import bagSlice from "./bagSlice";
const mainStore = configureStore({
  reducer: {
    signupPageData: signupPageDataSlice.reducer,
    pricingData: pricingDataSlice.reducer,
    tabPrices: tabPricesSlice.reducer,
    data: dataSlice.reducer,
    featuresList: featuresListSlice.reducer,
    bag: bagSlice.reducer,
  },
});

export default mainStore;
