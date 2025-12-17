import axios from "axios";

const username = localStorage.getItem("username");
const password = localStorage.getItem("password");

const BASE_URL = "http://localhost:8080/api/support";

export const getAllSupports = () => {
  return axios.get(BASE_URL, {
    auth: { username, password }
  });
};

export const getSupportById = (id) => {
  return axios.get(`${BASE_URL}/${id}`, {
    auth: { username, password }
  });
};

export const createSupport = (support) => {
  return axios.post(BASE_URL, support, {
    auth: { username, password }
  });
};
