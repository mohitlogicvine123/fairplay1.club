import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postAPI, postAPIAuth } from "../../../services/apiInstance";
import { STATIC_STAKES } from "../../../constants/StaticStakes";

export const fetchStakeButtons = createAsyncThunk(
  "stakes/fetchStakeButtons",
  async (_, { rejectWithValue, getState }) => {
    const token = getState().user?.token || "";

    if (!token) {
      rejectWithValue("User not authorized");
    }

    const response = await postAPIAuth("getStackButtonAPI");
    return response?.data?.data;
  }
);
export const updateStakeButtons = createAsyncThunk(
  "stakes/updateStakeButtons",
  async (payload, { rejectWithValue, getState }) => {
    const token = getState().user?.token || "";

    if (!token) {
      rejectWithValue("User not authorized");
    }

    try {
      const res = await postAPIAuth("updateButtonAPI", payload);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const stakeSlice = createSlice({
  name: "stakes",
  initialState: {
    defaultStakes: STATIC_STAKES,
    loading: false,
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStakeButtons.pending, (state) => {
          state.loading = true;
      })
      .addCase(fetchStakeButtons.fulfilled, (state, action) => {
        state.loading = false;
        state.defaultStakes = action.payload?.priceArray || STATIC_STAKES;
      })
      .addCase(fetchStakeButtons.rejected, (state) => {
        state.loading = false;
      });
    builder
      .addCase(updateStakeButtons.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateStakeButtons.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(updateStakeButtons.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default stakeSlice.reducer;
