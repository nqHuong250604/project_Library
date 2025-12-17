import "./App.css";
import BookComponent from "./components/admin/BookComponent/BookComponent";
import ListBookComponent from "./components/admin/ListBookComponent/ListBookComponent";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/home";
import Borrow from "./components/user/borrowBook/borrow";
import Support from "./components/user/support/Support";
import UserManagement from "./components/admin/Management/UserManagement";
import BorrowManagement from "./components/admin/Management/BorrowManagement";
import UserComponent from "./components/admin/Management/UserComponent";
import HeaderComponent from "./components/admin/headerComponent/HeaderComponent";
import ReportManagement from "./components/admin/Management/ReportManagement";
import HomeAdmin from "./components/admin/HomeAdmin";
import Profile from "./components/user/profile/Profile";
import UpdatePassword from "./components/user/updatePassword/UpdatePassword";
import AdminSupport from "./components/admin/Management/AdminSupport";
import ListBookUser from "./components/user/ListBookUser/ListBookUser";

function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>

          {/* LOGIN */}
          <Route path="/" element={<Navigate to="/home" replace/>}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/login" element={<Login />}></Route>


          {/* ADMIN */}
          <Route path="/admin/home" element={<HomeAdmin />}></Route>
          
          <Route path="/admin/book" element={<ListBookComponent />}></Route>
          <Route path="/admin/add-book" element={<BookComponent />}></Route>
          <Route path="/admin/edit-book/:id" element={<BookComponent />}></Route>

          <Route path="/admin/user" element={<UserManagement />}></Route>
          <Route path="/admin/add-user" element={<UserComponent />}></Route>
          <Route path="/admin/edit-user/:id" element={<UserComponent />}></Route>

          <Route path="/admin/borrow" element={<BorrowManagement />}></Route>

          <Route path="/admin/report" element={<ReportManagement />}></Route>

          <Route path="/admin/support" element={<AdminSupport />}></Route>

          {/* USER */}
          <Route path="/user" element={<Home />}></Route>
          <Route path="/user/list-book" element={<ListBookUser />}></Route>
          <Route path="/user/borrowed-book-list" element={<Borrow />}></Route>
          <Route path="/user/support" element={<Support />}></Route>
          <Route path="/user/profile" element={<Profile />}></Route>
          <Route path="/user/update-password" element={<UpdatePassword />}></Route>

          <Route path="/user/borrowed-book-list" element={<Borrow />}></Route>
          
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
