import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../svg/logo_book.svg";
import "./HeaderUser.css";

const HeaderUser = () => {
  const navigate = useNavigate();

  return (
    <header className="header fixed">
      <div className="main-content">
        <div className="body">
          <div className="logo-block" onClick={() => navigate("/")}>
            <img src={Logo} alt="Library Book" className="logo" />
            <div className="logo-text">Library Book</div>
          </div>
          {/* <nav className="nav">
            <ul>
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/user/list-book")}>Books</li>
              <li onClick={() => navigate("/user/support")}>Support</li>
            </ul>
          </nav> */}
          <div className="action">
            <button onClick={() => navigate("/login")} className="btn btn-sign-up">
              Login
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderUser;
