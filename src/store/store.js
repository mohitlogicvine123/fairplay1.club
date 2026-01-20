import { configureStore } from "@reduxjs/toolkit";
import { userReducer } from "./slices/authSlice/LoginSlice";
import { modalReducer } from "./slices/modalSlice/modalSlice";
import { userDetailsReducer } from "./slices/userDetails/userDetailSlice";
import homeSportsReducer from "./slices/homeSportsSlice/homeSportsSlice";
import marqueeReducer from "./slices/marqueeSlice/marqueSlice";
import marketSlice from "./slices/marketSlice/marketSlice";
import betSlice from "./slices/openBets/openBets";
import sportsSlice from "./slices/otherSports/otherSports";
import otherSportsMarket from "./slices/otherSportsMarket/otherSportsMarket";
import stakeReducer from './slices/stakesSlice/stakesSlice'
import casinoSlice from './slices/casino/casinoSlice'
import authPopupReducer from './slices/authPopupSlice/authPopupSlice';
import eventReducer from './slices/eventSlice/eventSlice';
import betPlacingReducer from './slices/betPlacingSlice/betPlacingSlice';
import { authMiddleware } from "./middleware/authMiddleware";
import { setStoreReference } from '../services/axiosInstance';



export const store = configureStore({
  reducer: {
    user: userReducer,
    modal: modalReducer, 
    userDetails: userDetailsReducer,
    homeSports: homeSportsReducer,
    marquee: marqueeReducer,
    market:marketSlice,
    openBets:betSlice,
    otherSports:sportsSlice,
    otherSportsMarket:otherSportsMarket,
    stakes: stakeReducer,
    casino:casinoSlice,
    authPopup: authPopupReducer,
    event: eventReducer,
    betPlacing: betPlacingReducer,
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware()
    .prepend(authMiddleware.middleware)
});

setStoreReference(store);