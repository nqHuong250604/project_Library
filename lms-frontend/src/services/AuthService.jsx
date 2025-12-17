// src/services/AuthService.js
export const login = (username, password) => {
  localStorage.setItem("username", username);
  localStorage.setItem("password", password);
};

export const logout = () => {
  localStorage.removeItem("username");
  localStorage.removeItem("password");
};

export const isLoggedIn = () => {
  return !!localStorage.getItem("username") && !!localStorage.getItem("password");
};

export const getAuth = () => {
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");
  return username && password ? { username, password } : null;
};
