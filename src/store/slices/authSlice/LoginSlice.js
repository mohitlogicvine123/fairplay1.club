import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  loading: false,
  data: JSON.parse(localStorage.getItem("userData")) || {},
  token: localStorage.getItem("authToken") || null,
  error: null,
};



const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginUser: (state, action) => {
      const { token, user } = action.payload;

      state.token = token;
      state.data = user;

      localStorage.setItem("authToken", token);
      localStorage.setItem("userData", JSON.stringify(user));
    },

      loginDemoUser:  (state, action) => {
      const { token, user } = action.payload;

      state.token = token;
      state.data = user;

      localStorage.setItem("authToken", token);
      localStorage.setItem("userData", JSON.stringify(user));
    },

    logoutUser: (state) => {
      state.token = null;
      state.data = {};
      localStorage.removeItem("authToken");
      localStorage.removeItem("userData");
    },
  },
});


export const { loginUser, loginDemoUser, logoutUser } = userSlice.actions;

export const userReducer = userSlice.reducer;
