import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBook,
  FaUsers,
  FaClipboardList,
  FaFileAlt,
  FaEnvelope,   // ✅ icon mới cho Support
  FaBars,
} from "react-icons/fa";

import { listUsers } from "../../services/UserService";
import { listBooks } from "../../services/BookService";
import { getAllBorrows } from "../../services/BorrowService";
import { getAllSupports } from "../../services/SupportService";

import "./HomeAdmin.css";

const HomeAdmin = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBooks: 0,
    booksInStock: 0,
    totalBorrows: 0,
    totalSupports: 0, // ✅ thêm
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const usersRes = await listUsers();
      const booksRes = await listBooks();
      const borrowsRes = await getAllBorrows();
      const supportsRes = await getAllSupports(); // ✅ fetch supports

      const booksData = booksRes.data;
      const borrowsData = borrowsRes.data;
      const supportsData = supportsRes.data;

      setStats({
        totalUsers: usersRes.data.length,
        totalBooks: booksData.length,
        booksInStock: booksData.reduce((sum, book) => sum + (book.stock || 0), 0),
        totalBorrows: borrowsData.length,
        totalSupports: supportsData.length, // ✅ cập nhật số lượng supports
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
          <FaBars />
        </button>

        <div className="menu-item" onClick={() => navigate("/admin/user")}>
          <FaUsers className="menu-icon" />
          {sidebarOpen && <span>Manage Users</span>}
        </div>
        <div className="menu-item" onClick={() => navigate("/admin/book")}>
          <FaBook className="menu-icon" />
          {sidebarOpen && <span>Manage Books</span>}
        </div>
        <div className="menu-item" onClick={() => navigate("/admin/borrow")}>
          <FaClipboardList className="menu-icon" />
          {sidebarOpen && <span>Manage Borrows</span>}
        </div>
        <div className="menu-item" onClick={() => navigate("/admin/report")}>
          <FaFileAlt className="menu-icon" />
          {sidebarOpen && <span>Reports</span>}
        </div>
        <div className="menu-item" onClick={() => navigate("/admin/support")}>
          <FaEnvelope className="menu-icon" /> {/* ✅ icon Support */}
          {sidebarOpen && <span>Supports</span>}
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content home-admin-container">
        <div style={{ paddingTop: "80px" }}></div>
        <h2 className="dashboard-title">Admin Dashboard</h2>

        <div className="dashboard-cards">
          <div className="card card-users">
            <FaUsers className="card-icon" onClick={() => navigate("/admin/user")} />
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>

          <div className="card card-books">
            <FaBook className="card-icon" onClick={() => navigate("/admin/book")} />
            <h3>Total Books</h3>
            <p>{stats.totalBooks}</p>
          </div>

          <div className="card card-stock">
            <FaClipboardList className="card-icon" onClick={() => navigate("/admin/book")} />
            <h3>Books in Stock</h3>
            <p>{stats.booksInStock}</p>
          </div>

          <div className="card card-borrows">
            <FaFileAlt className="card-icon" onClick={() => navigate("/admin/borrow")} />
            <h3>Total Borrows</h3>
            <p>{stats.totalBorrows}</p>
          </div>

          <div className="card card-supports">
            <FaEnvelope className="card-icon" onClick={() => navigate("/admin/support")} />
            <h3>Total Supports</h3>
            <p>{stats.totalSupports}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomeAdmin;
