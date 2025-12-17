import React, { useState, useEffect } from "react";
import {
  createUser,
  getUserById,
  updateUser,
} from "../../../services/UserService";
import { useNavigate, useParams } from "react-router-dom";

const UserComponent = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [roles, setRoles] = useState("ROLE_USER"); 
  const [password, setPassword] = useState("");

  const { id } = useParams();
  const [errors, setErrors] = useState({
    email: "",
    username: "",
    roles: "",
    password: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getUserById(id)
        .then((response) => {
          setEmail(response.data.email ?? "");
          setUsername(response.data.username ?? "");
          setRoles(response.data.roles?.[0] ?? "ROLE_USER");
          setPassword(response.data.password ?? "");
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, [id]);

  function saveOrUpdateUser(e) {
    e.preventDefault();

    if (validateForm()) {
      let user;

      if (id) {
        user = { email, username, roles: [roles] };
      } else {
        user = { email, username, password, roles: [roles] };
      }

      if (id) {
        updateUser(id, user)
          .then(() => {
            alert("Update thành công!");
            navigate("/admin/user");
          })
          .catch((error) => {
            console.error(
              "Update user error:",
              error.response?.data || error.message
            );
            alert("Update thất bại!");
          });
      } else {
        createUser(user)
          .then(() => {
            alert("Tạo user thành công!");
            navigate("/admin/user");
          })
          .catch((error) => {
            console.error(
              "Create user error:",
              error.response?.data || error.message
            );
            alert("Tạo user thất bại!");
          });
      }
    }
  }

  function validateForm() {
    let valid = true;
    const errorsCopy = { ...errors };

    if (email.trim()) {
      errorsCopy.email = "";
    } else {
      errorsCopy.email = "Email is required";
      valid = false;
    }

    if (username.trim()) {
      errorsCopy.username = "";
    } else {
      errorsCopy.username = "Username is required";
      valid = false;
    }

    if (roles.trim()) {
      errorsCopy.roles = "";
    } else {
      errorsCopy.roles = "Role is required";
      valid = false;
    }

    if (!id) {
      // Khi tạo user mới thì password là bắt buộc
      if (password.trim()) {
        errorsCopy.password = "";
      } else {
        errorsCopy.password = "Password is required";
        valid = false;
      }
    }

    setErrors(errorsCopy);
    return valid;
  }

  function pageTitle() {
    return id ? (
      <h2 className="text-center">Update User</h2>
    ) : (
      <h2 className="text-center">Add User</h2>
    );
  }

  return (
    <div className="container">
      <div style={{paddingTop:"100px"}}></div>
      <br />
      <div className="row">
        <div className="card col-md-6 offset-md-3 offset-md-3">
          {pageTitle()}
          <div className="card-body">
            <form>
              <div className="form-group mb-2">
                <label className="form-label">Email:</label>
                <input
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Username:</label>
                <input
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  className={`form-control ${
                    errors.username ? "is-invalid" : ""
                  }`}
                  onChange={(e) => setUsername(e.target.value)}
                />
                {errors.username && (
                  <div className="invalid-feedback">{errors.username}</div>
                )}
              </div>

              {!id && (
                <div className="form-group mb-2">
                  <label className="form-label">Password:</label>
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    className={`form-control ${
                      errors.password ? "is-invalid" : ""
                    }`}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {errors.password && (
                    <div className="invalid-feedback">{errors.password}</div>
                  )}
                </div>
              )}

              <div className="form-group mb-2">
                <label className="form-label">Role:</label>
                <select
                  value={roles}
                  className={`form-control ${errors.roles ? "is-invalid" : ""}`}
                  onChange={(e) => setRoles(e.target.value)}
                >
                  <option value="ROLE_USER">ROLE_USER</option>
                  <option value="ROLE_ADMIN">ROLE_ADMIN</option>
                </select>
                {errors.roles && (
                  <div className="invalid-feedback">{errors.roles}</div>
                )}
              </div>

              <button
                type="button"
                className="btn btn-success"
                onClick={saveOrUpdateUser}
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

export default UserComponent;