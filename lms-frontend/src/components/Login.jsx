import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../assets/css/Login.css";

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    remember: false,
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username) newErrors.username = "Vui lòng nhập tên đăng nhập";
    if (!formData.password) newErrors.password = "Vui lòng nhập mật khẩu";
    if (isRegister) {
      if (!formData.confirmPassword)
        newErrors.confirmPassword = "Vui lòng nhập lại mật khẩu";
      else if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "Mật khẩu nhập lại không khớp";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      if (isRegister) {
        // ==== ĐĂNG KÝ ====
        try {
          const res = await axios.post("http://localhost:8080/api/auth/register", {
            username: formData.username,
            password: formData.password,
            email: formData.username + "@gmail.com", // fake email
          });
          setMessage(res.data.message || "✅ Đăng ký thành công");
          setIsRegister(false);
        } catch (err) {
          setMessage(err.response?.data?.error || "❌ Đăng ký thất bại");
        }
      } else {
        // ==== ĐĂNG NHẬP ====
        try {
          const res = await axios.post("http://localhost:8080/api/auth/login", {
            username: formData.username,
            password: formData.password,
          });

          setMessage("✅ Đăng nhập thành công");

          localStorage.setItem("username", formData.username);
          localStorage.setItem("password", formData.password);

          localStorage.setItem("user", JSON.stringify(res.data));

          const roles = res.data.roles || [];
          if (roles.includes("ROLE_ADMIN")) {
            navigate("/admin/home");
          } else if (roles.includes("ROLE_USER")) {
            navigate("/user");
          } else {
            navigate("/home");
          }
        } catch (err) {
          setMessage(
            err.response?.data?.error ||
              "❌ Đăng nhập thất bại, kiểm tra tên/mật khẩu!"
          );
        }
      }

      if (!formData.remember && !isRegister) {
        setFormData({
          username: "",
          password: "",
          confirmPassword: "",
          remember: false,
        });
      }
    }
  };

  const toggleForm = () => {
    setIsRegister(!isRegister);
    setFormData({
      username: "",
      password: "",
      confirmPassword: "",
      remember: false,
    });
    setErrors({});
    setMessage("");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>{isRegister ? "Đăng ký" : "Đăng nhập"}</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="username"
              placeholder="Tên đăng nhập"
              value={formData.username}
              onChange={handleChange}
            />
            {errors.username && (
              <span className="error-text">{errors.username}</span>
            )}
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Mật khẩu"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && (
              <span className="error-text">{errors.password}</span>
            )}
          </div>

          {isRegister && (
            <div className="form-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Nhập lại mật khẩu"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && (
                <span className="error-text">{errors.confirmPassword}</span>
              )}
            </div>
          )}

          {!isRegister && (
            <div className="form-remember">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />
              <label>Ghi nhớ đăng nhập</label>
            </div>
          )}

          <button type="submit" className="btn-submit">
            {isRegister ? "Đăng ký" : "Đăng nhập"}
          </button>
        </form>

        {message && <p className="message-text">{message}</p>}

        <p className="toggle-text">
          {isRegister ? "Đã có tài khoản?" : "Chưa có tài khoản?"}{" "}
          <button type="button" className="toggle-link" onClick={toggleForm}>
            {isRegister ? "Đăng nhập ngay" : "Đăng ký ngay"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
