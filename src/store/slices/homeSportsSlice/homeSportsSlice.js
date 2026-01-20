import { createSlice } from "@reduxjs/toolkit";
const initialState = {};

const homeSportsSlice = createSlice({
  name: "homeSports",
  initialState,
  reducers: {
    setSportData: (state, action) => {
      const { eventTypeId, data } = action.payload;
      state[eventTypeId] = data;
    },
    clearSportData: (state, action) => {
      const { eventTypeId } = action.payload;
      delete state[eventTypeId];
    },
    clearAllSports: (state) => {
      state = initialState;
    },
  },
});

export const { setSportData, clearSportData, clearAllSports } = homeSportsSlice.actions;
export default homeSportsSlice.reducer;
