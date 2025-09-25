import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './postsSlice';
import uiReducer from './uiSlice';

const store = configureStore({
  reducer: { posts: postsReducer, ui: uiReducer }
});
export default store;