import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import CreateRide from "./CreateRide";
import BookRide from "./BookRide";
import Bookings from "./Bookings";
import ChangePassword from "./ChangePassword";
import MyRides from "./MyRides";
import RoleRoute from "./RoleRoute";

function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home user={user} />} />
        <Route
          path="/create-ride"
          element={
            <RoleRoute user={user} role="DRIVER">
              <CreateRide user={user} />
            </RoleRoute>
          }
        />
        <Route
          path="/book-ride"
          element={
            <RoleRoute user={user} role="RIDER">
              <BookRide user={user} />
            </RoleRoute>
          }
        />
        <Route
          path="/bookings"
          element={
            <RoleRoute user={user}>
              <Bookings />
            </RoleRoute>
          }
        />
        <Route
          path="/my-rides"
          element={
            <RoleRoute user={user} role="DRIVER">
              <MyRides user={user} />
            </RoleRoute>
          }
        />
        <Route
          path="/change-password"
          element={
            <RoleRoute user={user}>
              <ChangePassword user={user} setUser={setUser} />
            </RoleRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;