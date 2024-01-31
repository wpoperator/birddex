import { createSlice } from '@reduxjs/toolkit';


export const selectedCardSlice = createSlice({
    name: 'selectedCard',
    initialState: {
        value: {
            current: -1,
            previous: -1,
        },
    },
    reducers: {
        setSelectedCard: (state, action) => {
            state.value.previous = state.value.current;
            state.value.current = action.payload;
        },
    },
});

export const { setSelectedCard } = selectedCardSlice.actions;

export default selectedCardSlice.reducer;
