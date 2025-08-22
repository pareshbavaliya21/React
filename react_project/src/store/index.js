import { configureStore } from "@reduxjs/toolkit";
import imgStoreSlice from "./imgStoreSlice";

const MainStore = configureStore({
    image:imgStoreSlice.reducer,
});

export default MainStore;