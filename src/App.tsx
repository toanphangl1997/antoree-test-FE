import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

import ProtectedRoute from "./components/ProtectedRoute";
import Bookmarks from "./pages/Bookmarks";
import Home from "./pages/Home";
import LessonDetail from "./pages/LessonDetail";
import LessonList from "./pages/LessonList";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [username, setUsername] = React.useState("");

  React.useEffect(() => {
    const token = localStorage.getItem("token");
    const savedName = localStorage.getItem("username");
    if (token) {
      setIsLoggedIn(true);
      if (savedName) setUsername(savedName);
    }
  }, []);

  const handleLogin = (name: string) => {
    setIsLoggedIn(true);
    setUsername(name);
    localStorage.setItem("username", name);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setIsLoggedIn(false);
    setUsername("");
  };

  return (
    <div className="app-container">
      <Router>
        <Navbar
          isLoggedIn={isLoggedIn}
          name={username}
          onLogout={handleLogout}
        />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/lessons" element={<LessonList />} />
            <Route path="/lessons/:id" element={<LessonDetail />} />
            <Route
              path="/bookmarks"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Bookmarks />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
        <Footer />
      </Router>
    </div>
  );
};

export default App;
