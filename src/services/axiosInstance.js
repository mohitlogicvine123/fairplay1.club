import axios from "axios";
import { CryptoInstance } from "../utils/crypto";
import {logoutUser} from '../store/slices/authSlice/LoginSlice';
export const CASINO_URL = 'https://dlobby.getid.vip'
const BASE_URL = import.meta.env.VITE_BASE_URL;


let storeRef = null;
export const setStoreReference = (store) => {
  storeRef = store;
};


/* ============================================================
  BASE INSTANCES
  ============================================================ */
export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const apiAUTH = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
export const apiAuthCasino = axios.create({
  baseURL: CASINO_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

/* ============================================================
   AUTH REQUEST INTERCEPTOR (add bearer token)
   ============================================================ */
apiAUTH.interceptors.request.use((config) => {
  const token = storeRef?.getState().user?.token || '';
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));


/* ============================================================
   SHARED ENCRYPTION LOGIC FOR BOTH api AND apiAUTH
   ============================================================ */
const encryptRequest = async (config) => {
  if (config.skipEncryption === true || config.method === "get") {
    return config;
  }

  const body = config.data || {};

  const encrypted = await CryptoInstance.encryptWithAESGCM(body);

  config.data = encrypted; // { data, iv }
  config.headers["Content-Type"] = "application/json; charset=utf-8";

  return config;
};

const decryptResponse = async (response) => {
    if (response.config.skipDecryption === true) {
        return response;
    }

    const enc = response.data;

    if (enc && enc.data && enc.iv) {
        const decrypted = await CryptoInstance.decryptWithAESGCM(enc);
        response.data = decrypted;
    }

    return response;
};

const decryptError = async (error) => {
  const enc = error?.response?.data;

  if (enc && enc.data && enc.iv) {
    try {
      const decrypted = await CryptoInstance.decryptWithAESGCM(enc);
      error.response.data = decrypted;
    } catch (e) {
      console.warn("Error while decrypting error response");
    }
  }
  return error;
};

const handleAuthError = async (error) => {
  const status = error?.response?.status;
  
  if (status === 401 || status === 403) {
    if (storeRef) {
      // const { logoutUser } = await import("../store/slices/authSlice/LoginSlice");
      storeRef.dispatch(logoutUser());
    }
  }
  
  return Promise.reject(error);
};


/* ============================================================
   APPLY ENCRYPT/DECRYPT TO BOTH INSTANCES
   ============================================================ */

// Public API
api.interceptors.request.use(encryptRequest, (e) => Promise.reject(e));
api.interceptors.response.use(decryptResponse, decryptError);

// Auth API
apiAUTH.interceptors.request.use(encryptRequest, (e) => Promise.reject(e));
apiAUTH.interceptors.response.use(decryptResponse, async (error) => {
    const decryptedError = await decryptError(error);
    return handleAuthError(decryptedError);
});

// casino
// Auth API
apiAuthCasino.interceptors.request.use(encryptRequest, (e) => Promise.reject(e));
apiAuthCasino.interceptors.response.use(decryptResponse, decryptError);

/* ============================================================
   STANDARD CALL WRAPPER
   ============================================================ */
export const postAPI = (url, params, config = {}) => {
    return api.post(url, params, config);
};

export const postAuthAPI = (url, params, config = {}) => {
    return apiAUTH.post(url, params, config);
};

export const postAuthCasino = (url, params, config = {}) => {
  return apiAuthCasino.post(url, params, config);
};
