import { configureStore } from '@reduxjs/toolkit'
import searchPetsParams from "../feature/search-pets/searchPetSlice"
import { petApi } from '../services/pet'
export const store = configureStore({
    reducer: {
        searchPetsParams,
        [petApi.reducerPath]: petApi.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(petApi.middleware),
    devTools: process.env.NODE_ENV !== 'production'
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


