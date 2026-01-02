import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUserDetailsAPI } from "../../../services/userApi";

export const fetchUserDetails = createAsyncThunk(
  "userDetails/fetchUserDetails",
  async (_, thunkAPI) => {
    try {
      const res = await getUserDetailsAPI();

      if (!res?.data?.success && !res?.data?.output) {
        return thunkAPI.rejectWithValue(
          res.data?.message || "Failed to fetch user details"
        );
      }

      return res.data.doc;

    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const isEqual = (obj1, obj2) => {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
};

const initialState = {
  loading: false,
  userDetails: JSON.parse(localStorage.getItem("userFullDetails")) || null,
  error: null,
};

const userDetailsSlice = createSlice({
  name: "userDetails",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUserDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchUserDetails.fulfilled, (state, action) => {
        state.loading = false;

        if (!isEqual(state.userDetails, action.payload)) {
          state.userDetails = action.payload;
          localStorage.setItem("userFullDetails", JSON.stringify(action.payload));
        }
      })

      .addCase(fetchUserDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch user details";
      });
  },
});

export const userDetailsReducer = userDetailsSlice.reducer;
