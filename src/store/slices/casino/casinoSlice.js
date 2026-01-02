import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postAPI, postAuthCasino } from "../../../services/axiosInstance";
import casinoData from "../../../services/casinoData";
import { postCasino } from "../../../services/apiInstance";


export const fetchCasinoGames = createAsyncThunk(
  "casino/fetchCasinoGames",
  async (provider, { rejectWithValue }) => {
    try {
      const response = await postAPI(
        "/getCasinoGamesAPI"
      );
console.log(response.data,"sd1122asasa");

      return {
        provider,
        games: response || []
      };

    } catch (err) {
      return rejectWithValue(err?.response?.data || "Error loading games");
    }
  }
);


const initialState = {
  mac88Games: casinoData,     
  providerGames: {},           
  loading: false,
  error: null,
};

const casinoSlice = createSlice({
  name: "casino",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchCasinoGames.pending, (state) => {
        state.loading = true;
      })
.addCase(fetchCasinoGames.fulfilled, (state, action) => {
  state.loading = false;

  const normalize = (str = "") =>
    str.toString().replace(/\s|-/g, "").toUpperCase();

  const providerName = normalize(action.payload.provider);

  // response.data.data contains the actual array
  const allGames = action.payload.games?.data?.data || [];
console.log(allGames,"sd1222ddddd1sasa");

  const filtered = allGames
    .filter(game => normalize(game.provider?.name) === providerName)
    .map(game => ({
      ...game,
      eventName:name,
      img_1: game.images?.[1].url, 
    }));

  state.providerGames[action.payload.provider] = filtered;
})
      .addCase(fetchCasinoGames.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default casinoSlice.reducer;
