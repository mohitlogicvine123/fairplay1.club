import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postAPIAuth } from "../../../services/apiInstance";

export const fetchBets = createAsyncThunk(
  "bets/fetchBets",
  async ({ deleted, result }, thunkAPI) => {
    try {
      const payload = { deleted, result };

      const response = await postAPIAuth("getBetsAPI", payload);

      // IMPORTANT FIX: return only the actual array
      return response.data.data; 
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || err.message || "Unknown error"
      );
    }
  }
);



const betsSlice = createSlice({
  name: "bets",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // pending
      .addCase(fetchBets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // fulfilled
      .addCase(fetchBets.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      // rejected
      .addCase(fetchBets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error fetching bets";
      });
  },
});

export default betsSlice.reducer;
