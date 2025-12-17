import React, { useEffect, useState } from "react";
import HeaderUserAfterLogin from "../HeaderUserAfterLogin/HeaderUserAfterLogin";
import { getUserById, updateUser } from "../../../services/UserService";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ username: "", email: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const userId = storedUser.id;

  useEffect(() => {
    if (userId) {
      fetchUser();
    }
  }, [userId]);

  const fetchUser = async () => {
    try {
      const res = await getUserById(userId);
      setUser(res.data);
      setFormData({
        username: res.data.username || "",
        email: res.data.email || "",
      });
    } catch (err) {
      console.error("Lỗi lấy thông tin user:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = async () => {
    try {
      await updateUser(userId, formData);
      setMessage("✅ Cập nhật thành công!");
      setEditMode(false);
      fetchUser();
    } catch (err) {
      console.error("Lỗi cập nhật user:", err);
      setMessage("❌ Cập nhật thất bại!");
    }
  };

  if (loading) {
    return (
      <div>
        <HeaderUserAfterLogin />
        <div style={{ paddingTop: "100px", textAlign: "center" }}>
          Đang tải thông tin...
        </div>
      </div>
    );
  }

  return (
    <div>
      <HeaderUserAfterLogin />
      <div style={{ paddingTop: "100px" }}></div>

      <div className="profile-container">
        <h2>Thông tin cá nhân</h2>
        <div className="profile-card">
          {!editMode ? (
            <>
              <p>
                <strong>Tên đăng nhập:</strong> {user?.username || "Không có"}
              </p>
              <p>
                <strong>Email:</strong> {user?.email || "Chưa có"}
              </p>
              <button
                className="btn-update"
                onClick={() => setEditMode(true)}
              >
                Cập nhật thông tin
              </button>
            </>
          ) : (
            <>
              <div className="form-group">
                <label>Tên đăng nhập</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="edit-buttons">
                <button className="btn-save" onClick={handleUpdate}>
                  Lưu
                </button>
                <button
                  className="btn-cancel"
                  onClick={() => setEditMode(false)}
                >
                  Hủy
                </button>
              </div>
              {message && <p className="message-text">{message}</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
