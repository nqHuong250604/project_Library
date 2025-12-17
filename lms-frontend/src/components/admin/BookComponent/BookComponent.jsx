import React, { useState, useEffect } from "react";
import { createBook, getBook, updateBook } from "../../../services/BookService";
import { useNavigate, useParams } from "react-router-dom";

const BookComponent = () => {
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [stock, setStock] = useState("");

  const { id } = useParams();

  const [errors, setErrors] = useState({
    image: "",
    title: "",
    author: "",
    genre: "",
    stock: "",
  });


  const navigator = useNavigate();

  useEffect(() => {
    if (id) {
      getBook(id)
        .then((response) => {
          setImage(response.data.image ?? "");
          setTitle(response.data.title ?? "");
          setAuthor(response.data.author ?? "");
          setGenre(response.data.genre ?? "");
          setStock(response.data.stock ?? "");
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, [id]);

  function saveOrUpdateBook(e) {
    e.preventDefault();

    if (validateForm()) {
      const book = { image, title, author, genre, stock: parseInt(stock, 10) };

      if (id) {
        // Update
        updateBook(id, book)
          .then(() => {
            navigator("/admin/book");
          })
          .catch((error) => {
            console.error(error);
          });
      } else {
        // Create
        createBook(book)
          .then(() => {
            navigator("/admin/book");
          })
          .catch((error) => {
            console.error(error);
          });
      }
    }
  }

  function validateForm() {
    let valid = true;

    const errorsCopy = { ...errors };

    if (image.trim()) {
      errorsCopy.image = "";
    } else {
      errorsCopy.image = "Image is required";
      valid = false;
    }

    if (title.trim()) {
      errorsCopy.title = "";
    } else {
      errorsCopy.title = "Title is required";
      valid = false;
    }

    if (author.trim()) {
      errorsCopy.author = "";
    } else {
      errorsCopy.author = "Author is required";
      valid = false;
    }

    if (genre.trim()) {
      errorsCopy.genre = "";
    } else {
      errorsCopy.genre = "Genre is required";
      valid = false;
    }

    if (stock !== "" && !isNaN(stock)) {
      errorsCopy.stock = "";
    } else {
      errorsCopy.stock = "Stock is required";
      valid = false;
    }

    setErrors(errorsCopy);
    return valid;
  }

  function pageTitle() {
    if (id) {
      return <h2 className="text-center">Update Book</h2>;
    } else {
      return <h2 className="text-center">Add Book</h2>;
    }
  }

  return (
    <div className="container">
      <div style={{paddingTop:"100px"}}></div>
      <br></br>
      <div className="row">
        <div className="card col-md-6 offset-md-3 offset-md-3">
          {pageTitle()}
          <div className="card-body">
            <form>
              <div className="form-group mb-2">
                <label className="form-label">Image:</label>
                <input
                  type="text"
                  placeholder="Enter Book image URL"
                  name="image"
                  value={image}
                  className={`form-control ${
                    errors.image ? "is-invalid" : ""
                  } `}
                  onChange={(e) => setImage(e.target.value)}
                ></input>
                {errors.image && (
                  <div className="invalid-feedback">{errors.image}</div>
                )}
              </div>
              <div className="form-group mb-2">
                <label className="form-label">Title:</label>
                <input
                  type="text"
                  placeholder="Enter Book title"
                  name="title"
                  value={title}
                  className={`form-control ${
                    errors.title ? "is-invalid" : ""
                  } `}
                  onChange={(e) => setTitle(e.target.value)}
                ></input>
                {errors.title && (
                  <div className="invalid-feedback">{errors.title}</div>
                )}
              </div>
              <div className="form-group mb-2">
                <label className="form-label">Author:</label>
                <input
                  type="text"
                  placeholder="Enter Book author"
                  name="author"
                  value={author}
                  className={`form-control ${
                    errors.author ? "is-invalid" : ""
                  } `}
                  onChange={(e) => setAuthor(e.target.value)}
                ></input>
                {errors.author && (
                  <div className="invalid-feedback">{errors.author}</div>
                )}
              </div>
              <div className="form-group mb-2">
                <label className="form-label">Genre:</label>
                <input
                  type="text"
                  placeholder="Enter Book genre"
                  name="genre"
                  value={genre}
                  className={`form-control ${
                    errors.genre ? "is-invalid" : ""
                  } `}
                  onChange={(e) => setGenre(e.target.value)}
                ></input>
                {errors.genre && (
                  <div className="invalid-feedback">{errors.genre}</div>
                )}
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Stock:</label>
                <input
                  type="text"
                  placeholder="Enter Book stock"
                  name="stock"
                  value={stock}
                  className={`form-control ${
                    errors.stock ? "is-invalid" : ""
                  } `}
                  onChange={(e) => setStock(e.target.value)}
                ></input>
                {errors.stock && (
                  <div className="invalid-feedback">{errors.stock}</div>
                )}
              </div>

              <button
                type="button"
                className="btn btn-success"
                onClick={saveOrUpdateBook}
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookComponent;
