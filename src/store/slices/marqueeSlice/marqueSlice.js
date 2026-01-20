import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api, apiAUTH } from "../../../services/axiosInstance";
const site_url = import.meta.env.VITE_SITE_URL;

// 🔹 Thunk: Fetch marquee messages
export const fetchMarqueeMessages = createAsyncThunk(
  "marquee/fetchMessages",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.post(`getMessagesAPI`, { siteurl: site_url });
      console.log(response.data,"sssssssd2323");
      
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "API Error");
    }
  }
);

const initialState = {
  marqueeMessage: "",
  loading: false,
  error: null,
};

const marqueeSlice = createSlice({
  name: "marquee",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchMarqueeMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMarqueeMessages.fulfilled, (state, action) => {
        state.loading = false;

        // API returns: { message: "text here" }, or similar
        state.marqueeMessage = action.payload.message || "";
      })
      .addCase(fetchMarqueeMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error fetching messages";
      });
  },
});

export default marqueeSlice.reducer;
