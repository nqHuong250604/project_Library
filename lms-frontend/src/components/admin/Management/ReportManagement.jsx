import React, { useEffect, useState } from "react";
import { listBooks } from "../../../services/BookService";
import "./Management.css";

const ReportManagement = () => {
  const [books, setBooks] = useState([]);
  const [report, setReport] = useState({
    totalBooks: 0,
    totalStock: 0,
    outOfStock: 0,
    booksByGenre: {},
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    listBooks()
      .then((response) => {
        const data = response.data;
        setBooks(data);
        generateReport(data);
      })
      .catch((error) => console.error(error));
  };

  const generateReport = (data) => {
    const totalBooks = data.length;
    const totalStock = data.reduce((sum, book) => sum + (book.stock || 0), 0);
    const outOfStock = data.filter(
      (book) => !book.stock || book.stock === 0
    ).length;

    const booksByGenre = {};
    data.forEach((book) => {
      if (book.genre) {
        booksByGenre[book.genre] = (booksByGenre[book.genre] || 0) + 1;
      }
    });

    setReport({ totalBooks, totalStock, outOfStock, booksByGenre });
  };

  return (
    <div className="report-container">
      <div style={{ paddingTop: "80px" }}></div>
      <h2 className="text-center">Book Report & Statistics</h2>

      <div className="report-summary">
        <p>
          <strong>Tổng số sách:</strong> {report.totalBooks}
        </p>
        <p>
          <strong>Tổng số sách trong kho:</strong> {report.totalStock}
        </p>
        <p>
          <strong>Sách hết stock:</strong> {report.outOfStock}
        </p>
      </div>

      <div className="report-genre">
        <h4>Số lượng sách theo thể loại:</h4>
        <ul>
          {Object.entries(report.booksByGenre).map(([genre, count]) => (
            <li key={genre}>
              <strong>{genre}:</strong> {count} sách
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ReportManagement;
