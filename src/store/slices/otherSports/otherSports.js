import {  createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { postAPIAuth } from "../../../services/apiInstance";
import { api, apiAUTH } from "../../../services/axiosInstance";

export const fetchSportsData = createAsyncThunk(
  "sports/fetchSportsData",
  async (payload, { rejectWithValue, getState }) => {
    try {
      const token = getState().user?.token || '';
      const endpoint = token? "/anotherSportsAPI" : "/freeAnotherSportsAPI";
      const axiosInstance = token? apiAUTH : api;

      const response = await axiosInstance.post(endpoint, payload);
      return response.data; 
    } catch (error) {
      return rejectWithValue(error.response?.data || "API error");
    }
  }
);


const sportsSlice = createSlice({
  name: "sports",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSportsData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSportsData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSportsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default sportsSlice.reducer;
