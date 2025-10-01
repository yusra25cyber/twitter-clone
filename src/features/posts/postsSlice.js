/*import { createSlice } from @reduxjs/toolkit;


const BASE URL = "yourownurl";

export const fetchPostsByUser = createAsyncThunk(
    'posts/fetchByUser',
    async (userId) => {
        const response = await fetch(`${BASE_URL}/posts/user/${userId}`)
        return response.json()
    }
)




const postSlice = createSlice({
    name: 'posts',
    initialState: {posts: [], loading: true},
    reducers: {},
        extraReducers: (builder) => {
    builder.addCase(fetchPostsByUser.fulfilled, (state, action) => {
        state.posts = action.payload
        state.loading = false
    });
  },   
});


export default postSlice.reducer;*/
