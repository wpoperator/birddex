import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: null
}

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setId: (state, action) => {
            state.value = action.payload
        }
    }
})

export const {setId} = userSlice.actions

export default userSlice.reducer
