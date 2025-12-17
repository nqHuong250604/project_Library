import React, { useState } from "react";
import HeaderUserAfterLogin from "../HeaderUserAfterLogin/HeaderUserAfterLogin";
import axios from "axios";

const Support = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/support", formData);
      setStatus("✅ Yêu cầu hỗ trợ đã được gửi thành công! Chúng tôi sẽ liên hệ sớm nhất.");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("❌ Gửi yêu cầu thất bại. Vui lòng thử lại sau.");
    }
  };

  return (
    <div>
      <HeaderUserAfterLogin />
      <div style={{ paddingTop: "120px" }}></div>

      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "20px",
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Trung tâm hỗ trợ
        </h2>

        <p>
          Nếu bạn gặp sự cố khi sử dụng hệ thống, vui lòng liên hệ qua email hoặc
          hotline, hoặc gửi yêu cầu hỗ trợ bằng form bên dưới.
        </p>

        <ul style={{ marginBottom: "20px" }}>
          <li>
            📧 Email: <a href="mailto:support@lms.com">support@lms.com</a>
          </li>
          <li>📞 Hotline: 0123-456-789</li>
        </ul>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", fontWeight: "bold" }}>Họ tên</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", fontWeight: "bold" }}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", fontWeight: "bold" }}>
              Nội dung cần hỗ trợ
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="4"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
              }}
            ></textarea>
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Gửi yêu cầu
          </button>
        </form>

        {status && (
          <p
            style={{
              marginTop: "15px",
              textAlign: "center",
              color: status.includes("❌") ? "red" : "green",
            }}
          >
            {status}
          </p>
        )}
      </div>
    </div>
  );
};

export default Support;
