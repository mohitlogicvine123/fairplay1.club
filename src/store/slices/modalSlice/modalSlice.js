import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  loginModal : false,
  rulesModal : false,
  openBets : false,
  confirmAgeModal : false,
  exposureModal : false,
  rollingCommissionModal : false,
  changePasswordModal : false,
  bookModal : false,
  searchModal : false,
  setValueModal:false
}

export const modalSlice = createSlice({
  name : "modal",
  initialState,
  reducers : {
    openLoginModal : (state) => {
      state.loginModal = true
    },
    closeLoginModal : (state) => {
      state.loginModal = false
    },
    openRulesModal : (state) => {
      state.rulesModal = true
    },
    closeRulesModal : (state) => {
      state.rulesModal = false
    },
    showOpenBets : (state) => {
      state.openBets = true
    },
    hideOpenBets : (state) => {
      state.openBets = false
    },
    openAgeConfirmationModal : (state) => {
      state.confirmAgeModal = true
    },
    closeAgeConfirmationModal : (state) => {
      state.confirmAgeModal = false
    },
    openExposureModal : (state) => {
      state.exposureModal = true
    },
    closeExposureModal : (state) => {
      state.exposureModal = false
    },
    openRollingCommissionModal : (state) => {
      state.rollingCommissionModal = true
    },
    closeRollingCommissionModal : (state) => {
      state.rollingCommissionModal = false
    },
    openChangePasswordModal : (state) => {
      state.changePasswordModal = true
    },
    closeChangePasswordModal : (state) => {
      state.changePasswordModal = false
    },
    openBookModal : (state) => {
      state.bookModal = true
    },
    closeBookModal : (state) => {
      state.bookModal = false
    },
    openSearchModal : (state) => {
      state.searchModal = true
    },
    closeSearchModal : (state) => {
      state.searchModal = false
    },
    openSetValueModal: (state) => {
      state. setValueModal= true
    },
    closeSetValueModal : (state) => {
      state. setValueModal= false
    },
    
  }
})

export const {
  openLoginModal, 
  closeLoginModal, 
  openRulesModal, 
  closeRulesModal, 
  showOpenBets, 
  hideOpenBets,
  openAgeConfirmationModal,
  closeAgeConfirmationModal,
  openExposureModal,
  closeExposureModal,
  openRollingCommissionModal,
  closeRollingCommissionModal,
  openChangePasswordModal,
  closeChangePasswordModal,
  openBookModal,
  closeBookModal,
  openSearchModal,
  closeSearchModal,
  openSetValueModal,
  closeSetValueModal,
} = modalSlice.actions

export const modalReducer =  modalSlice.reducer