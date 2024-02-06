import { createSlice } from '@reduxjs/toolkit'

export const listPositionSlice = createSlice({
    name: 'listPosition',
    initialState: {
        value: {
            listItems: {
                sightings: [],
                bird: {
                    image: '',
                    common_name: '',
                }},
            row: -1,
        },
    },
    reducers: {
        setListPosition: (state, action) => {
            // console.log(action.payload)
            state.value.row = action.payload
            // if (action.payload >= state.value.rows) {
            //     state.value.row = -1;
            // } else if (action.payload < -1) {
            //     state.value.row = state.value.rows - 1;
            // }
        },
        // setRows: (state, action) => {
        //     state.value.rows = action.payload
        // },
        setListItems: (state, action) => {
            state.value.listItems = action.payload
        },
        setListInitialState: (state) => {
            state.value.listItems = {
                sightings: [],
                bird: {
                    image: '',
                    common_name: '',
                }}
            state.value.row = -1
        },
        // addListItem: (state, action) => {
        //     state.value.listItems.push(action.payload)
        // },
        // removeList: (state, action) => {
        //     state.value.listItems.splice(action.payload, 1)
        // },
    },
})

export const {
    setListPosition,
    // setRows,
    setListItems,
    // addListItem,
    // removeListItem,
    setListInitialState,
} = listPositionSlice.actions

export default listPositionSlice.reducer
