// apiinstance.js
import { api, apiAUTH, apiAuthCasino } from "./axiosInstance";

// no auth token required
export const getAPI = async (url, params) => {
  // axios.get second arg is config, so treat body as params
  const response = await api.get(url, { params });
  return response;
};

// auth token required
export const getAPIAuth = async (url, params) => {
  const response = await apiAUTH.get(url, { params });
  return response;
};

// no auth token required
export const postAPI = async (url, params) => {
  const response = await api.post(url, params);
  return response;
};
// no auth token required
export const postCasino = async (url, params) => {
  const response = await apiAuthCasino.post(url, params);
  return response;
};

// auth token required
export const postAPIAuth = async (url, params) => {
  const response = await apiAUTH.post(url, params);
  return response;
};

export const putAPIAuth = async (url, params) => {
  const response = await apiAUTH.put(url, params);
  return response;
};

// auth token required + multipart
export const formDataAuth = async (url, params) => {
  const response = await apiAUTH.post(url, params, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response;
};
