import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
name:"searchGpt",
initialState:{
    toggleValue:false
},
reducers:{
    toggleSearchPage:(state )=>{
        state.toggleValue = !state.toggleValue;
    }
}
})
 export const {toggleSearchPage} = gptSlice.actions;
export default gptSlice.reducer;