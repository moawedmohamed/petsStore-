import { createSlice, current, PayloadAction } from "@reduxjs/toolkit";
import { Animals, SearchParamsType } from "../../types";

const slice = createSlice({
    name: "auth",
    initialState: {
        value: { email: '', password: '' }
    },
    reducers: {
        searchAllPets: (state, action: PayloadAction<{ email: string, password: string }>) => {
            state.value = action.payload;
        }
    }
})
export const { searchAllPets } = slice.actions
export default slice.reducer