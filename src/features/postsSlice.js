import { createSlice } from "@reduxjs/toolkit";
import postsData from '../data/posts.json';

const postsSlice = createSlice({
    name: 'posts',
    initialState: {
        posts: postsData
    },
    reducers:{}
});

export default postsSlice.reducer;