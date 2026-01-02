// services/userApi.js
import { getAPIAuth, postAPI, postAPIAuth } from "../services/apiInstance";

export const getUserDetailsAPI = async () => {
  return await postAPIAuth("/getUserDetailsAPI");
};

export const createOtpAPI = async () => {
  return await postAPIAuth("/createOtpAPI",payload);
};

export const verifyOtpApi = async () => {
  return await postAPIAuth("/loginWithOtpAPI",payload);
};

export const createUserOtpAPI = async () => {
  return await postAPI("/createUserOtpAPI",payload);
};