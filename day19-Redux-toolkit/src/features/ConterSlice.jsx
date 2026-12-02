import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name:'counter',
    // this is a State for holding data
    initialState:{
        count:0,


    },
    // here is the actions for updating the state 
    reducers:{
        increment:(State) =>{
            State.count++;
        },
        decrement:(State) => {
               State.count--;
        },
    }
});
export const {increment,decrement} = counterSlice.actions;
export default counterSlice.reducer;