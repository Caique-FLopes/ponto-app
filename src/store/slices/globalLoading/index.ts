import {createSlice} from '@reduxjs/toolkit';
import {initialState} from './constants';

export const globalLoadingSlice = createSlice({
  name: 'globalLoading',
  initialState,
  reducers: {
    showGlobalLoading: state => {
      state.isLoading = true;
    },
    hideGlobalLoading: state => {
      state.isLoading = false;
    },
  },
});

export const {showGlobalLoading, hideGlobalLoading} =
  globalLoadingSlice.actions;

export default globalLoadingSlice.reducer;
