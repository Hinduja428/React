import { createSlice} from "@reduxjs/toolkit";
 let initialState={
    value: 0,

 };
 const counterSlice=createSlice({
    initialState: initialState,
    name: "counter",
    reducers:{
        increment:(state)=>
        {
         state.count=state.count+1;

        },

    },
 });

 export const{increment}=counterSlice.actions;

 export default counterSlice.reducer