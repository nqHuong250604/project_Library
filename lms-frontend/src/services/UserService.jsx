import axios from "axios";

const REST_API_USER_BASE_URL = "http://localhost:8080/api/users";

const createAxiosInstance = () => {
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");

  return axios.create({
    baseURL: REST_API_USER_BASE_URL,
    auth: { username, password },
  });
};

export const listUsers = () => createAxiosInstance().get();
export const createUser = (user) => createAxiosInstance().post("/", user);
export const getUserById = (userId) => createAxiosInstance().get("/" + userId);
export const updateUser = (id, user) => createAxiosInstance().put("/" + id, user);
export const deleteUser = (userId) => createAxiosInstance().delete("/" + userId);
