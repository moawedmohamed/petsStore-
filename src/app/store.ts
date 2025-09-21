import { configureStore } from '@reduxjs/toolkit'
import searchPetsParams from "../feature/search-pets/searchPetSlice"
export const store = configureStore({
    reducer: {
        searchPetsParams
    },
    devTools: process.env.NODE_ENV !== 'production'
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch=typeof store.dispatch


