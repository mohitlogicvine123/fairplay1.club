import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    show: false,
    type: 'login',      //login / forgotpassword
};

const authPopupSlice = createSlice({
    name: 'authPopup',
    initialState,
    reducers: {
        showAuthPopup: (state, action) => {
            state.show = true;
            state.type = action.payload?.type;
        },
        toggleAuthPopupType: (state, action) => {
            state.type = action.payload?.type;
        },
        hideAuthPopup: (state) => {
            state.show = false;
            // state.type = null;
        },
    },
})

export const {
    showAuthPopup,
    toggleAuthPopupType,
    hideAuthPopup
} = authPopupSlice.actions;
export default authPopupSlice.reducer;