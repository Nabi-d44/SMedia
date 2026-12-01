import { createSlice } from "@reduxjs/toolkit";

const storySlice = createSlice({
    name : "story",
    initialState :{
        storyData : null,
        storyList : null,
        currentUserStory : null
    },
    reducers : {
        setstoryData : (state,action)=>{
            state.storyData = action.payload
        },
        setstoryList : (state,action)=>{
            state.storyList = action.payload
        },
        setcurrentUserStory : (state,action)=>{
            state.currentUserStory = action.payload
        },
    }
})
export const {setstoryData,setstoryList,setcurrentUserStory} = storySlice.actions
export default storySlice.reducer