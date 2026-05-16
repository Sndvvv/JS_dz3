import { createSlice } from "@reduxjs/toolkit";
import usersData from '../data/users.json';

const usersSlice = createSlice({
    name: 'users',
    initialState: {
        users: usersData
    },
    reducers:{}
});

export default usersSlice.reducer;