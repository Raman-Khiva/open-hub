import { counterSlice } from "@/features/counter/counter.slice";
import { configureStore } from "@reduxjs/toolkit";
import { api } from "./api";




export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer
    ,
    [api.reducerPath]: api.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
