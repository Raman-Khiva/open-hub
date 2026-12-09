'use client'
import { Provider } from "react-redux"
import { store } from "./store"
import { useEffect } from "react"
import { reposApi } from "@/features/repos/repos.api"





export const StoreProvider = ( {
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {

  useEffect(() => {
      Object.assign(window, {
        store,
        reposApi,
      });
    }, []);
  return (
    <Provider store={store}>
      {children}
    </Provider>
  )
}
