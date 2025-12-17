import axios from "axios";

const REST_API_BOOK_BASE_URL = "http://localhost:8080/api/books";

const createAxiosInstance = () => {
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");

  return axios.create({
    baseURL: REST_API_BOOK_BASE_URL,
    auth: { username, password },
  });
};

export const listBooks = () => createAxiosInstance().get();
export const createBook = (book) => createAxiosInstance().post("/", book);
export const getBook = (bookId) => createAxiosInstance().get("/" + bookId);
export const updateBook = (id, book) => createAxiosInstance().put("/" + id, book);
export const deleteBook = (bookId) => createAxiosInstance().delete("/" + bookId);
