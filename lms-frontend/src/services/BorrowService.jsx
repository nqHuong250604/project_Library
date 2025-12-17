import axios from "axios";

const REST_API_BORROW_BASE_URL = "http://localhost:8080/api/borrow";

const createAxiosInstance = () => {
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");

  return axios.create({
    baseURL: REST_API_BORROW_BASE_URL,
    auth: { username, password },
  });
};

export const borrowBook = (userId, bookId) => {
  return createAxiosInstance().post(`/${userId}/${bookId}`);
};

export const returnBook = (borrowId) => {
  return createAxiosInstance().put(`/return/${borrowId}`);
};

export const getBorrowsByUser = (userId) => {
  return createAxiosInstance().get(`/user/${userId}`);
};

export const getAllBorrows = () => {
  return createAxiosInstance().get();
};
