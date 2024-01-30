import { createSlice } from '@reduxjs/toolkit';


export const listPositionSlice = createSlice({
    name: 'listPosition',
    initialState: {
        value: {
            listItems: [
                {
                    id: 1,
                    date: '2024-01-22',
                    location: 'Alice Wainwright Park',
                    lat: 25.7483317,
                    lng: -80.2064008,
                    image: 'https://images.unsplash.com/photo-1677088441517-4ee9e91d84a2',
                    user: {
                        id: 1,
                        email: 'user1@example.com',
                        first_name: 'Emily',
                        last_name: 'Johnson',
                        location: 'Miami, FL',
                        lat: 25.7616798,
                        lng: -80.1917902,
                    },
                    bird: {
                        id: 141,
                        common_name: 'White Ibis',
                        sci_name: 'Eudocimus albus',
                        conservation_status: 'Low Concern',
                        image: 'https://images.unsplash.com/photo-1502202758319-377d4fe4b6fa',
                    },
                },
                {
                    id: 2,
                    date: '2024-01-24',
                    location: 'Maurice A. Ferré Park',
                    lat: 25.7843583,
                    lng: -80.1871918,
                    image: 'https://images.unsplash.com/photo-1679092026845-56313d1ba0d5',
                    user: {
                        id: 1,
                        email: 'user1@example.com',
                        first_name: 'Emily',
                        last_name: 'Johnson',
                        location: 'Miami, FL',
                        lat: 25.7616798,
                        lng: -80.1917902,
                    },
                    bird: {
                        id: 141,
                        common_name: 'White Ibis',
                        sci_name: 'Eudocimus albus',
                        conservation_status: 'Low Concern',
                        image: 'https://images.unsplash.com/photo-1502202758319-377d4fe4b6fa',
                    },
                },
            ],
            row:-1,
            rows:3
        },
    },
    reducers: {
        setListPosition: (state, action) => {
            console.log(action.payload)
            state.value.row = action.payload;
            if (action.payload >= state.value.rows) {
                state.value.row = -1;
            } else if (action.payload < -1) {
                state.value.row = state.value.rows - 1;
            }
        },
        setRows: (state, action) => {
            state.value.rows = action.payload;
        },
        addListItem: (state, action) => {
            state.value.listItems.push(action.payload);
        },
        removeList: (state, action) => {
            state.value.listItems.splice(action.payload, 1);
        }
    },
});

export const { setListPosition, setRows, addListItem, removeListItem } = listPositionSlice.actions;

export default listPositionSlice.reducer;
