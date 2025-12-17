import React, { useEffect, useState } from "react";
import { getBorrowsByUser, returnBook } from "../../../services/BorrowService";
import { listBooks } from "../../../services/BookService";
import HeaderUserAfterLogin from "../HeaderUserAfterLogin/HeaderUserAfterLogin";
import "./Borrow.css";

const Borrow = () => {
  const [borrows, setBorrows] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lấy userId từ localStorage (sau khi login đã lưu user info)
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const userId = user.id;

  useEffect(() => {
    if (userId) {
      fetchBorrows();
      fetchBooks();
    }
  }, [userId]);

  const fetchBorrows = async () => {
    try {
      const res = await getBorrowsByUser(userId);
      setBorrows(res.data);
    } catch (err) {
      console.error("Lỗi lấy borrow:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchBooks = async () => {
    try {
      const res = await listBooks();
      setBooks(res.data);
    } catch (err) {
      console.error("Lỗi lấy books:", err);
    }
  };

  const handleReturn = async (borrowId) => {
    try {
      await returnBook(borrowId);
      alert("✅ Trả sách thành công!");
      fetchBorrows();
    } catch (err) {
      console.error("Lỗi trả sách:", err);
    }
  };

  const getBookById = (id) => books.find((b) => b.id === id) || {};

  const formatDate = (dateStr) => {
    if (!dateStr) return "Không có";
    const d = new Date(dateStr);
    return d.toLocaleDateString("vi-VN");
  };

  return (
    <div>
      <HeaderUserAfterLogin />
      <div style={{ paddingTop: "120px" }}></div>

      <div
        className="borrow-container"
        style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}
      >
        <h2>Danh sách sách đã mượn</h2>

        {loading ? (
          <p>Đang tải dữ liệu...</p>
        ) : borrows.length === 0 ? (
          <p>Bạn chưa mượn sách nào.</p>
        ) : (
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Tên sách</th>
                <th>Tác giả</th>
                <th>Trạng thái</th>
                <th>Hạn trả</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {borrows.map((b) => {
                const book = getBookById(b.bookId);
                return (
                  <tr key={b.id}>
                    <td>{book.title || "Chưa có dữ liệu"}</td>
                    <td>{book.author || "Chưa có dữ liệu"}</td>
                    <td>{b.returned ? "Đã trả" : "Chưa trả"}</td>
                    <td>{formatDate(b.dueDate)}</td>
                    <td>
                      {!b.returned && (
                        <button
                          className="btn btn-sm btn-warning"
                          onClick={() => handleReturn(b.id)}
                        >
                          Trả sách
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Borrow;
