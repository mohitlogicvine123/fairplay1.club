import {  createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { postAPIAuth } from "../../../services/apiInstance";

export const fetchMarketData = createAsyncThunk(
  "sports/fetchSportsData",
  async ({ eventTypeId, marketId }, { rejectWithValue }) => {
    try {
      const payload = {
        eventTypeId,
        marketId,
      };
console.log(payload,"fxcxcxcww");

      const response = await postAPIAuth("anotherSportsAPI", payload);
      console.log(response,"sdsdxxxxxxxxxxxxxxxxxxxxxxxxxxxxxw");
      return response.data; 
      
    } catch (error) {
      return rejectWithValue(error.response?.data || "API error");
    }
  }
);
export const fetchMarketDataFromSocket = createAsyncThunk(
  "otherSportsMarket/fetchFromSocket",
  async (socketData) => {
    return socketData;
  }
);


const marketSlice = createSlice({
  name: "marketData",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMarketData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMarketData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchMarketData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default marketSlice.reducer;
