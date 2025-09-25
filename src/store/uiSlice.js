import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { theme: 'light', error: null },
  reducers: {
    setTheme: (state, action) => { state.theme = action.payload; },
    setError: (state, action) => { state.error = action.payload; },
    clearError: (state) => { state.error = null; },
  }
});
export const { setTheme, setError, clearError } = uiSlice.actions;
export default uiSlice.reducer;