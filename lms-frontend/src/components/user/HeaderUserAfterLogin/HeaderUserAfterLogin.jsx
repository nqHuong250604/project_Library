import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../svg/logo_book.svg";
import { FcSettings } from "react-icons/fc";
import "./HeaderUserAfterLogin.css";
import { logout } from "../../../services/AuthService";

const HeaderUserAfterLogin = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navigateTo = (path) => {
    setShowMenu(false);
    navigate(path);
  };

  return (
    <header className="header fixed">
      <div className="main-content">
        <div className="body">
          <div className="logo-block" onClick={() => navigateTo("/")}>
            <img src={Logo} alt="Library Book" className="logo" />
            <div className="logo-text">Library Book</div>
          </div>

          <nav className="nav">
            <ul>
              <li onClick={() => navigateTo("/")}>Home</li>
              <li onClick={() => navigateTo("/user/list-book")}>Books</li>
              <li onClick={() => navigateTo("/user/borrowed-book-list")}>Borrowed Books</li>
              <li onClick={() => navigateTo("/user/support")}>Support</li>
            </ul>
          </nav>

          <div className="user-settings">
            <FcSettings
              style={{ cursor: "pointer", fontSize: "24px" }}
              onClick={() => setShowMenu(!showMenu)}
            />
            {showMenu && (
              <div className="user-menu">
                <button onClick={() => navigateTo("/user/profile")}>Profile</button>
                <button onClick={() => navigateTo("/user/update-password")}>Đổi mật khẩu</button>
                <button onClick={handleLogout}>Đăng xuất</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderUserAfterLogin;
