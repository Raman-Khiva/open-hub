'use client'
import { Provider } from "react-redux";
import { ReactNode } from "react"
import store from "./store"



const StoreProvider = ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>
        {children}
    </Provider>
);


export default StoreProvider;