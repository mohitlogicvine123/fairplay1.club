// marketSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { postAPIAuth } from "../../../services/apiInstance";


export const getMarketById = createAsyncThunk(
  "market/getMarketById",
  async (eventId, { rejectWithValue }) => {
    try {
      const payload = { eventId };
      const response = await postAPIAuth("/getMarketByIdAPI", payload);
      return response.data; 
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error fetching market");
    }
  }
);


const marketSlice = createSlice({
  name: "market",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },

  extraReducers: (builder) => {
    builder
      .addCase(getMarketById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMarketById.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getMarketById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default marketSlice.reducer;
