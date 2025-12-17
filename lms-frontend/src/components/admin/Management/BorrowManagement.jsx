import React, { useEffect, useState } from "react";
import { getAllBorrows } from "../../../services/BorrowService";
import "./Management.css";

const BorrowManagement = () => {
  const [borrows, setBorrows] = useState([]);
  const [filters, setFilters] = useState({
    bookId: "",
    userId: "",
    returned: "",
  });
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    getAllBorrows()
      .then((response) => {
        setBorrows(response.data);
        setSearchResults(response.data); // Mặc định hiển thị tất cả
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSearch = () => {
    const results = borrows.filter((borrow) => {
      // Lọc BookId
      const matchBookId = filters.bookId === "" || borrow.bookId.toString().includes(filters.bookId);
      // Lọc UserId
      const matchUserId = filters.userId === "" || borrow.userId.toString().includes(filters.userId);
      
      // Lọc trạng thái Returned
      let matchReturned = true; // mặc định true nếu không filter
      if (filters.returned === "true") matchReturned = borrow.returned === true;
      if (filters.returned === "false") matchReturned = borrow.returned === false;

      return matchBookId && matchUserId && matchReturned;
    });

    setSearchResults(results);
  };

  return (
    <div>
      <div style={{paddingTop: "80px"}}></div>
      <h2 className="text-center">
        List of Borrowers
      </h2>

      {/* Thanh lọc */}
      <div className="search-container">
        <input
          type="text"
          name="bookId"
          placeholder="Tìm theo BookId"
          value={filters.bookId}
          onChange={handleFilterChange}
        />
        <input
          type="text"
          name="userId"
          placeholder="Tìm theo UserId"
          value={filters.userId}
          onChange={handleFilterChange}
        />
        <select name="returned" value={filters.returned} onChange={handleFilterChange}>
          <option value="">Tất cả</option>
          <option value="true">Đã trả</option>
          <option value="false">Chưa trả</option>
        </select>
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="container_borrow">
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>Id</th>
              <th>UserId</th>
              <th>BookId</th>
              <th>Ngày mượn</th>
              <th>Trạng thái trả sách</th>
              <th>Hạn trả sách</th>
            </tr>
          </thead>
          <tbody>
            {searchResults.map((borrow) => (
              <tr key={borrow.id}>
                <td>{borrow.id}</td>
                <td>{borrow.userId}</td>
                <td>{borrow.bookId}</td>
                <td>{borrow.borrowDate}</td>
                <td>{borrow.returned ? "Đã trả" : "Chưa trả"}</td>
                <td>{borrow.dueDate}</td>
              </tr>
            ))}
            {searchResults.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>Không có dữ liệu</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BorrowManagement;
