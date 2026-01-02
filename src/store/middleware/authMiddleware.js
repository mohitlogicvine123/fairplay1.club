import { createListenerMiddleware } from '@reduxjs/toolkit';
import { logoutUser } from '../slices/authSlice/LoginSlice';
export const authMiddleware = createListenerMiddleware();


authMiddleware.startListening({
    actionCreator: logoutUser,
    effect: async (action, listenerApi) => {
        const { dispatch } = listenerApi;

        localStorage.clear();
        setTimeout(()=> {
            window.location.reload()
        }, 500);
    },
});
