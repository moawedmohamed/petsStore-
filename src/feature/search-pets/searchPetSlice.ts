import { createSlice, current, PayloadAction } from "@reduxjs/toolkit";
import { Animals, SearchParamsType } from "../../types";

const slice = createSlice({
    name: "searchPetsParams",
    initialState: {
        value: { location: '', animal: '' as Animals, breed: '' } as SearchParamsType
    },
    reducers: {
        searchAllPets: (state, action: PayloadAction<SearchParamsType>) => {
            state.value = action.payload;
        }
    }
})
export const { searchAllPets} = slice.actions
export default slice.reducer