import React, { useEffect, useState } from 'react';
import HeaderComponent from '../headerComponent/HeaderComponent';
import axios from 'axios';

const AdminSupport = () => {
  const [supports, setSupports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Lấy username và password từ localStorage (lưu khi login)
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");

  useEffect(() => {
    const fetchSupports = async () => {
      try {
        // Gửi request với Basic Auth
        const res = await axios.get("http://localhost:8080/api/support", {
          auth: { username, password }  // ✅ Basic Auth
        });
        setSupports(res.data);
      } catch (err) {
        setError("Không thể tải dữ liệu hỗ trợ!");
        console.error("Error fetching supports:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSupports();
  }, [username, password]);

  return (
    <div>
      <HeaderComponent />
      <div style={{ paddingTop: "100px", paddingLeft: "20px", paddingRight: "20px" }}>
        <h2>📩 Danh sách hỗ trợ từ người dùng</h2>

        {loading && <p>Đang tải dữ liệu...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && supports.length === 0 && <p>Không có yêu cầu hỗ trợ nào.</p>}

        {!loading && supports.length > 0 && (
          <table border="1" width="100%" cellPadding="10">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Email</th>
                <th>Nội dung</th>
                <th>Ngày gửi</th>
              </tr>
            </thead>
            <tbody>
              {supports.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.username}</td>
                  <td>{s.email}</td>
                  <td>{s.message}</td>
                  <td>{s.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminSupport;
