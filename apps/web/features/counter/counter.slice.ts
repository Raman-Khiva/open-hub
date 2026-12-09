import { createSlice } from "@reduxjs/toolkit";




export const counterSlice = createSlice({
   name : 'counter',
  initialState: {
     count : 1
   },
  reducers: {
    increment: (state) => {
        state.count +=1
     },
   },


  })


export const actions = counterSlice.actions;
