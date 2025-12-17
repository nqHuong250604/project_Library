import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import HeaderUserAfterLogin from "../HeaderUserAfterLogin/HeaderUserAfterLogin";
import { FaSearch } from "react-icons/fa";
import "./ListBookUser.css";
import { listBooks } from "../../../services/BookService";
import { borrowBook } from "../../../services/BorrowService";

const ListBookUser = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchType, setSearchType] = useState("title"); // title, author, genre
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 8;

  // lấy userId và token từ localStorage
  const storedUser = JSON.parse(localStorage.getItem("user")) || null;
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    listBooks()
      .then((res) => {
        setTimeout(() => {
          setBooks(res.data);
          setLoading(false);
        }, 500);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleBorrow = (bookId) => {
    const user = JSON.parse(localStorage.getItem("user")); // lưu khi login
    if (!user) {
      alert("Bạn cần đăng nhập trước khi mượn sách!");
      return;
    }

    borrowBook(user.id, bookId)
      .then((res) => {
        alert("Bạn đã mượn sách thành công!");
        setBooks((prev) =>
          prev.map((b) => (b.id === bookId ? { ...b, stock: b.stock - 1 } : b))
        );
      })
      .catch((err) => {
        console.error(err);
        alert("Mượn sách thất bại!");
      });
  };

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
    setCurrentPage(1);
  };

  const filteredBooks = books.filter((b) =>
    b[searchType]?.toLowerCase().includes(searchValue.toLowerCase())
  );

  // Phân trang
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  const handlePageChange = (pageNum) => setCurrentPage(pageNum);

  return (
    <>
      <HeaderUserAfterLogin />
      <div style={{ paddingTop: "100px" }}></div>
      <div className="container mt-4">
        {/* Thanh tìm kiếm */}
        <div className="d-flex mb-3 align-items-center gap-2">
          <select
            className="form-select w-auto"
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
          >
            <option value="title">Tên sách</option>
            <option value="author">Tác giả</option>
            <option value="genre">Thể loại</option>
          </select>
          <div className="search-input-wrapper">
            <input
              type="text"
              className="form-control"
              placeholder={`Tìm kiếm theo ${searchType}`}
              value={searchValue}
              onChange={handleSearchChange}
            />
            <FaSearch className="search-icon" />
          </div>
        </div>

        {/* List sách */}
        <div className="row">
          {loading
            ? Array(booksPerPage)
                .fill()
                .map((_, idx) => (
                  <div className="col-md-3 mb-4" key={idx}>
                    <div className="card h-100">
                      <Skeleton height={180} />
                      <div className="card-body">
                        <h5 className="card-title">
                          <Skeleton width={150} />
                        </h5>
                        <p className="card-text">
                          <Skeleton width={100} /> <br />
                          <Skeleton width={120} /> <br />
                          <Skeleton width={80} />
                        </p>
                      </div>
                      <div className="card-footer text-center">
                        <Skeleton width={100} height={30} />
                      </div>
                    </div>
                  </div>
                ))
            : currentBooks.map((book) => (
                <div className="col-md-3 mb-4" key={book.id}>
                  <div className="card h-100 book-card">
                    <img
                      src={book.image}
                      className="card-img-top"
                      alt={book.title}
                      height="180"
                    />
                    <div className="card-body">
                      <h5 className="card-title">{book.title}</h5>
                      <p className="card-text">
                        <strong>Tác giả:</strong> {book.author} <br />
                        <strong>Thể loại:</strong> {book.genre} <br />
                        <strong>Tồn kho:</strong> {book.stock}
                      </p>
                    </div>
                    <div className="card-footer text-center">
                      <button
                        className="btn btn-primary"
                        disabled={book.stock <= 0}
                        onClick={() => handleBorrow(book.id)}
                      >
                        {book.stock > 0 ? "Mượn sách" : "Hết sách"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav>
            <ul className="pagination justify-content-center">
              {Array.from({ length: totalPages }, (_, idx) => (
                <li
                  key={idx}
                  className={`page-item ${
                    currentPage === idx + 1 ? "active" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(idx + 1)}
                  >
                    {idx + 1}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </>
  );
};

export default ListBookUser;
