import { createSlice } from "@reduxjs/toolkit";

const imgStoreSlice = createSlice({
    name: "image",
    initalState:[],
    reducers:{
        setimage(state,action){
            console.log("slice",action.payload)
            return action.payload;
        }
    }
})
export const imgStoreAction = imgStoreSlice.actions;
export default imgStoreSlice;