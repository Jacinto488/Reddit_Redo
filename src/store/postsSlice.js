import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchPosts, fetchComments, searchReddit } from '../api/reddit';

export const loadPosts = createAsyncThunk('posts/loadPosts', async (subreddit) => {
  return await fetchPosts(subreddit);
});

export const loadComments = createAsyncThunk('posts/loadComments', async (permalink) => {
  return await fetchComments(permalink);
});

export const searchPosts = createAsyncThunk('posts/searchPosts', async (query) => {
  return await searchReddit(query);
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: [], comments: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadPosts.pending, (state) => { state.status = 'loading'; })
      .addCase(loadPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadPosts.rejected, (state) => { state.status = 'failed'; })
      .addCase(loadComments.fulfilled, (state, action) => {
        state.comments = action.payload;
      })
      .addCase(searchPosts.pending, (state) => { state.status = 'loading'; })
      .addCase(searchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(searchPosts.rejected, (state) => { state.status = 'failed'; });
  }
});

export default postsSlice.reducer;