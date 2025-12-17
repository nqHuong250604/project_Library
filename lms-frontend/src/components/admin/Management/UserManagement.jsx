import React, { useEffect, useState } from "react";
import { listUsers, deleteUser } from "../../../services/UserService";
import { useNavigate } from "react-router-dom";
import "./Management.css";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [searchType, setSearchType] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const navigator = useNavigate();

  useEffect(() => {
    getAllUsers();
  }, []);

  function getAllUsers() {
    listUsers()
      .then((response) => {
        setUsers(response.data);
        setSearchResults(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  const handleSearch = () => {
    const results = users.filter((user) => {
      let matchSearch = true;
      if (searchType && searchValue) {
        if (searchType === "email") {
          matchSearch = user.email
            .toLowerCase()
            .includes(searchValue.toLowerCase());
        } else if (searchType === "username") {
          matchSearch = user.username
            .toLowerCase()
            .includes(searchValue.toLowerCase());
        }
      }

      const matchRole =
        roleFilter === "" ||
        user.roles.some((r) => r.toLowerCase() === roleFilter.toLowerCase());

      return matchSearch && matchRole;
    });

    setSearchResults(results);
  };

  function addNewUser() {
    navigator("/admin/add-user");
  }

  function updateUser(id) {
    navigator(`/admin/edit-user/${id}`);
  }

  function removeUser(id) {
    deleteUser(id)
      .then(() => {
        getAllUsers();
      })
      .catch((error) => {
        console.error(error);
      });
  }

  return (
    <div>
      <div style={{paddingTop: "80px"}}></div>
      <h2 className="text-center">
        List of Users
      </h2>

      <button className="btn btn-dark mb-2" onClick={addNewUser}>
        Add User
      </button>

      {/* Thanh tìm kiếm */}
      <div className="search-container">
        <select
          value={searchType}
          onChange={(e) => {
            setSearchType(e.target.value);
            setSearchValue(""); // reset input khi đổi kiểu
          }}
        >
          <option value="">Chọn kiểu tìm kiếm</option>
          <option value="email">Email</option>
          <option value="username">Username</option>
        </select>

        {searchType && (
          <input
            type="text"
            placeholder={`Nhập ${searchType}`}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        )}

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="">Tất cả Role</option>
          <option value="ROLE_ADMIN">ADMIN</option>
          <option value="ROLE_USER">USER</option>
        </select>

        <button className="btn btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className="container_user">
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>User Id</th>
              <th>Email</th>
              <th>Username</th>
              <th>Role User</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {searchResults.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.email}</td>
                <td>{user.username}</td>
                <td>{user.roles.join(", ")}</td>
                <td>
                  <div className="d-flex gap-2 justify-content-center">
                    <button
                      className="btn btn-info"
                      onClick={() => updateUser(user.id)}
                    >
                      Update
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => removeUser(user.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {searchResults.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  Không có dữ liệu
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
