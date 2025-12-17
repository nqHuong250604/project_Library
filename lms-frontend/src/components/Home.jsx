import React, { useEffect, useState } from "react";
import "../assets/css/Home.css";
import Des from "../assets/icon/des.svg";
import Dev from "../assets/icon/dev.svg";
import Marketing from "../assets/icon/marketing.svg";
import Star from "../assets/icon/star.svg";
import Learn from "../assets/img/learn2.jpg";
import Blog1 from "../assets/img/blog1.jpg";
import Blog2 from "../assets/img/blog2.jpg";
import Blog3 from "../assets/img/blog3.jpg";
import { listBooks } from "../services/BookService";
import HeaderUser from "./user/header/HeaderUser";
import HeaderUserAfterLogin from "./user/HeaderUserAfterLogin/HeaderUserAfterLogin";
import { isLoggedIn } from "../services/AuthService";

const Home = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getAllBooks();
  }, []);

  function getAllBooks() {
    listBooks()
      .then((response) => {
        setBooks(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  return (
    <div>
      {/* <!-- header --> */}
      {isLoggedIn() ? <HeaderUserAfterLogin /> : <HeaderUser />}
      <div style={{paddingTop: "60px"}}></div>
      {/* <!-- main --> */}
      <div className="main">
        {/* <!-- hero --> */}
        <div className="hero">
          <div className="main-content">
            <div className="body">
              {/* <!-- hero left --> */}
              <div className="media-block">
                <img
                  src="https://media.istockphoto.com/id/949118068/vi/anh/s%C3%A1ch-v%E1%BB%9F.jpg?s=612x612&w=0&k=20&c=0chhd8BWYUNQidNDqUF-JsxLwj8xKoGnC92_AcuCQkA="
                  alt="Learn without limits and spread knowledge."
                  className="img"
                />
                <div className="hero-summary">
                  {/* <!-- item 1 --> */}
                  <div className="item">
                    <div className="icon">
                      <img src={Des} alt="" />
                    </div>

                    <div className="infor">
                      <p className="label">120 Books</p>
                      <p className="title">Fiction</p>
                    </div>
                  </div>

                  {/* <!-- item 2 --> */}
                  <div className="item">
                    <div className="icon icon2">
                      <img src={Dev} alt="" />
                    </div>

                    <div className="infor">
                      <p className="label">80 Books</p>
                      <p className="title">Science</p>
                    </div>
                  </div>

                  {/* <!-- item 3 --> */}
                  <div className="item">
                    <div className="icon icon3">
                      <img src={Marketing} alt="" />
                    </div>

                    <div className="infor">
                      <p className="label">50 Books</p>
                      <p className="title">History</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- hero right --> */}
              <div className="content-block">
                <h1 className="heading">Library Management System</h1>
                <p className="desc">
                  Search, borrow and manage your books with ease.
                </p>

                <div className="cta-group">
                  <a href="#!" className="btn hero-cta">
                    View Books
                  </a>
                </div>

                <p className="desc desc-recent">Recent engagenment</p>
                <p className="desc stats">
                  <strong>5K</strong> Books <strong>100+</strong> Authors
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- popular --> */}
        <div className="popular">
          <div className="main-content">
            <div className="popular-top">
              {/* <!-- popular left --> */}
              <div className="infor">
                <h2 className="heading-lv2">Featured Books</h2>
                <p className="desc">
                  Build new skills with new trendy courses and shine for the
                  next future career.
                </p>
              </div>

              {/* <!-- popular right --> */}
              <div className="controls">
                <button className="control-btn">
                  {/* <!-- <img src="./assets/icon/prev.svg" alt=""> -->
                <!-- <svg viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M659.2 917.333333l66.133333-66.133333L386.133333 512 725.333333 172.8 659.2 106.666667 256 512z" fill="#ff"></path></g></svg> --> */}
                  <svg
                    viewBox="0 0 1024 1024"
                    className="icon"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                  >
                    <path d="M659.2 917.333333l66.133333-66.133333L386.133333 512 725.333333 172.8 659.2 106.666667 256 512z"></path>
                  </svg>
                </button>
                <button className="control-btn">
                  {/* <!-- <img src="./assets/icon/next.svg" alt=""> --> */}
                  <svg
                    viewBox="0 0 48 48"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                  >
                    <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      <polygon points="17.1,5 14,8.1 29.9,24 14,39.9 17.1,43 36,24"></polygon>
                    </g>
                  </svg>
                </button>
              </div>
            </div>

            <div className="course-list">
              {/* <!-- course item 1 --> */}
              {books.map((book) => (
                <div className="course-item" key={book.id}>
                  <a href="#!">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="thumb"
                    />
                  </a>
                  <div className="infor">
                    <div className="head">
                      <h3 className="title">
                        <a className="line-clamp break-all" href="#!">
                          {book.title}
                        </a>
                      </h3>
                      <div className="rating">
                        <img src={Star} alt="" className="star" />
                        <span className="avalue">4.5</span>
                      </div>
                    </div>
                    <p className="desc line-clamp line-2 break-all">
                      Thể loại: {book.genre}
                    </p>

                    <div className="foot">
                      <span className="price">$120.75</span>
                      <button className="btn btn-book">Buy now</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* <!-- features --> */}
        <div className="features">
          <div className="main-content">
            <div className="body">
              <div className="images">
                <img
                  src={Learn}
                  alt="Learner outcomes through our awesome platform"
                />
              </div>
              <div className="content">
                <h2 className="heading-lv2">
                  Powerful features for managing your library
                </h2>
                <p className="desc">
                  Easily search, borrow, and manage thousands of books.
                </p>
                <p className="desc">Lesson Impact Report (2022)</p>
                <a href="#!" className="btn cta-btn">
                  Sign Up
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Blogs --> */}
        <div className="blogs">
          <div className="main-content">
            <div className="blog-top">
              <h2 className="heading-lv2">Our blog</h2>
              <p className="desc">
                Read our regular travel blog and know the latest update of tour
                and travel
              </p>
            </div>

            <div className="blog-list">
              {/* <!-- item 1 --> */}
              <div className="item">
                <a className="#!">
                  <img
                    src={Blog1}
                    alt="How to become a pro web designer in 2022 and get remot job?"
                    className="thumb"
                  />
                </a>
                <div className="infor">
                  <span className="date">21 November 2021</span>
                  <a className="#!">
                    <h3 className="title">
                      Top 10 most borrowed books this month
                    </h3>
                  </a>
                  <a href="#!" className="btn">
                    Read More
                  </a>
                </div>
              </div>

              {/* <!-- item 2 --> */}
              <div className="item">
                <a className="#!">
                  <img
                    src={Blog2}
                    alt="How to become a pro web designer in 2022 and get remot job?"
                    className="thumb"
                  />
                </a>
                <div className="infor">
                  <span className="date">21 November 2021</span>
                  <a className="#!">
                    <h3 className="title">
                      New arrivals: Explore the latest collection
                    </h3>
                  </a>
                  <a href="#!" className="btn">
                    Read More
                  </a>
                </div>
              </div>

              {/* <!-- item 3 --> */}
              <div className="item">
                <a className="#!">
                  <img
                    src={Blog3}
                    alt="How to become a pro web designer in 2022 and get remot job?"
                    className="thumb"
                  />
                </a>
                <div className="infor">
                  <span className="date">21 November 2021</span>
                  <a className="#!">
                    <h3 className="title">
                      Library tips: How to find your favorite books quickly
                    </h3>
                  </a>
                  <a href="#!" className="btn">
                    Read More
                  </a>
                </div>
              </div>
            </div>

            <div className="dots">
              <span className="dot"></span>
              <span className="dot active"></span>
              <span className="dot"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
