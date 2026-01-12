import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const BASE_URL =
  "https://6f6ae8f7-0b6b-4010-9ea8-034cf0ac076c-00-348zvd0z6acw5.pike.replit.dev";

export const fetchPostsByUser = createAsyncThunk(
  "posts/fetchByUser",
  async (userId) => {
    const response = await fetch(`${BASE_URL}/posts/user/${userId}`);
    return response.json();
  }
);

const postSlice = createSlice({
  name: "posts",
  initialState: { posts: [], loading: true },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchPostsByUser.fulfilled, (state, action) => {
      state.posts = action.payload;
      state.loading = false;
    });
  },
});

export default postSlice.reducer;
