import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice";
import postSlice from "./postSlice"
import storySlice from "./storySlice"
import shortsSlice from "./shortsSlice"
import messageSlice from "./messageSlice"
import socketSlice from "./socketSlice"

export const store = configureStore({
  reducer: {
    user: userSlice,
    post : postSlice,
    story : storySlice,
    shorts : shortsSlice,
    message : messageSlice,
    socket : socketSlice,
  },
});
