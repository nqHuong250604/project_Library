import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FcSettings } from "react-icons/fc";

const HeaderComponent = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === "/login" || location.pathname === "/home" || location.pathname === "/user/list-book" || location.pathname === "/user/borrowed-book-list"
    || location.pathname === "/user/support" || location.pathname === "/user/update-password" || location.pathname === "/user/profile"
    || location.pathname === "/user"
  ) {
    return null;
  }

  const handleLogout = () => {
    navigate("/login");
    setShowMenu(false);
  };

  const handleUpdatePassword = () => {
    navigate("/private");
    setShowMenu(false);
  };

  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg fixed-top">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/admin/home">
          Trang chủ
        </Link>

        <ul className="navbar-nav">
          <li className="nav-item">
            <Link className="nav-link" to="/admin/book">
              Quản lí sách
            </Link>
          </li>
        </ul>

        <ul className="navbar-nav">
          <li className="nav-item">
            <Link className="nav-link" to="/admin/user">
              Quản lí người dùng
            </Link>
          </li>
        </ul>

        <ul className="navbar-nav">
          <li className="nav-item">
            <Link className="nav-link" to="/admin/borrow">
              Quản lí mượn-trả
            </Link>
          </li>
        </ul>

        <ul className="navbar-nav">
          <li className="nav-item">
            <Link className="nav-link" to="/admin/report">
              Báo cáo - Thống kê
            </Link>
          </li>
        </ul>

        <ul className="navbar-nav">
          <li className="nav-item">
            <Link className="nav-link" to="/admin/support">
              Hỗ trợ
            </Link>
          </li>
        </ul>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarScroll"
        >
          <div style={{ position: "relative" }}>
            <FcSettings
              style={{ cursor: "pointer", fontSize: "28px" }}
              onClick={() => setShowMenu(!showMenu)}
            />

            {showMenu && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  marginTop: "10px",
                  backgroundColor: "white",
                  color: "black",
                  borderRadius: "6px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                  zIndex: 1000,
                  minWidth: "120px",
                }}
              >
                {/* <button
                  onClick={handleUpdatePassword}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "none",
                    background: "transparent",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  Đổi mật khẩu
                </button> */}

                <button
                  onClick={handleLogout}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "none",
                    background: "transparent",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  Đăng xuất
                </button>
                
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default HeaderComponent;
