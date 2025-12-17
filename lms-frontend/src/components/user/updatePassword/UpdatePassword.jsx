import React, { useState } from "react";
import HeaderUserAfterLogin from "../HeaderUserAfterLogin/HeaderUserAfterLogin";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UpdatePassword = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const userId = storedUser.id;
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");

  const handleUpdatePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setMessage("❌ Mật khẩu mới và xác nhận không khớp!");
      return;
    }

    try {
      await axios.put(
        `http://localhost:8080/api/users/${userId}/update-password`,
        { oldPassword, newPassword },
        {
          auth: { username, password },
        }
      );

      localStorage.removeItem("user");
      localStorage.removeItem("username");
      localStorage.removeItem("password");
      localStorage.removeItem("role");

      alert("✅ Cập nhật mật khẩu thành công! Vui lòng đăng nhập lại.");

      navigate("/login");
    } catch (error) {
      console.error("Update password error:", error);
      setMessage("❌ Có lỗi xảy ra khi cập nhật mật khẩu.");
    }
  };

  return (
    <div>
      <HeaderUserAfterLogin />
      <div style={{ paddingTop: "100px" }}></div>

      <div
        style={{
          maxWidth: "400px",
          margin: "0 auto",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          backgroundColor: "#fff",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Đổi mật khẩu
        </h2>
        <form onSubmit={handleUpdatePassword}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
              Mật khẩu cũ
            </label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
              Mật khẩu mới
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
              Xác nhận mật khẩu mới
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Cập nhật mật khẩu
          </button>
        </form>

        {message && (
          <p
            style={{
              marginTop: "15px",
              textAlign: "center",
              color: message.includes("❌") ? "red" : "green",
            }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default UpdatePassword;
