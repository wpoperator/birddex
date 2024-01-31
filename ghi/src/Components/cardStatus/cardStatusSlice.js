import { createSlice } from '@reduxjs/toolkit';


export const cardStatusSlice = createSlice({
    name: 'cardStatus',
    initialState: {
        value: {
            listItems: [],
            row:-1,
        },
    },
    reducers: {
        setCardStatus: (state, action) => {
            state.value.row = action.payload;
        },
    },
});

export const { setCardStatus } = cardStatusSlice.actions;

export default cardStatusSlice.reducer;
