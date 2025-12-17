import React, { useEffect, useState } from "react";
import { deleteBook, listBooks } from "../../../services/BookService";
import { useNavigate } from "react-router-dom";
import "./ListBook.css";


const ListBookComponent = () => {
  const [books, setBooks] = useState([]); 
  const [searchType, setSearchType] = useState(""); // title / author / genre
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState([]);


  const navigator = useNavigate();

  useEffect(() => {
    getAllBooks();
  }, []);

  function getAllBooks() {
    listBooks()
      .then((response) => {
        setBooks(response.data);
        setSearchResults(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  function addNewBook() {
    navigator("/admin/add-book");
  }

  function updateBook(id) {
    navigator(`/admin/edit-book/${id}`);
  }

  function removeBook(id) {
    deleteBook(id)
      .then(() => {
        getAllBooks();
      })
      .catch((error) => {
        console.error(error);
      });
  }

  const handleSearch = () => {
    const results = books.filter((book) => {
      if (!searchType || !searchValue) return true;

      if (searchType === "title") {
        return book.title.toLowerCase().includes(searchValue.toLowerCase());
      }
      if (searchType === "author") {
        return book.author.toLowerCase().includes(searchValue.toLowerCase());
      }
      if (searchType === "genre") {
        return book.genre.toLowerCase().includes(searchValue.toLowerCase());
      }

      return true;
    });

    setSearchResults(results);
  };


  return (
    <>
      <div style={{paddingTop: "80px"}}></div>
      <h2 className="text-center">
        List of Books
      </h2>
      <button className="btn btn-dark mb-2" onClick={addNewBook}>
        Add Book
      </button>

      {/* Thanh tìm kiếm */}
      <div className="search-container mb-3">
        <select
          value={searchType}
          onChange={(e) => {
            setSearchType(e.target.value);
            setSearchValue("");
          }}
        >
          <option value="">Chọn kiểu tìm kiếm</option>
          <option value="title">Title</option>
          <option value="author">Author</option>
          <option value="genre">Genre</option>
        </select>

        {searchType && (
          <input
            type="text"
            placeholder={`Nhập ${searchType}`}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        )}

        <button className="btn btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Book Id</th>
            <th>Book Image</th>
            <th>Book Title</th>
            <th>Book Author</th>
            <th>Book Genre </th>
            <th>Book Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {searchResults.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>
                {book.image ? (
                  <img
                    src={book.image}
                    alt={book.title}
                    style={{
                      width: "60px",
                      height: "80px",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  "No Image"
                )}
              </td>

              <td className="book-title">{book.title}</td>
              <td>{book.author}</td>
              <td>{book.genre}</td>
              <td>{book.stock}</td>
              <td>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-info"
                    onClick={() => updateBook(book.id)}
                  >
                    Update
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => removeBook(book.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {searchResults.length === 0 && (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                Không có dữ liệu
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
};

export default ListBookComponent;
