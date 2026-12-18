
import { useState, createContext, useContext } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate,
  useNavigate
} from "react-router-dom";

import { Login } from "./components/loginComponent";
import { Registration } from "./components/registerComponent";
import { Dashboard } from "./components/dashbordComponent";
import { AddSession } from "./components/addsessionComponent";

export const UserContext = createContext();

export const ProtectedRoute = ({ children }) => {
  const { token } = useContext(UserContext);

  return token ? children : <Navigate to="/login" />;
};

function Navbar() {
  const { token, setToken, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const logout = () => {
    setToken("");
    setUser("");
    navigate("/login");
  };

  return (
    <header className="navbar">
      <h2>Smart Study Planner</h2>

      <nav className="nav-links">
        {token ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/addsession">Add Session</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

function App() {
  const [token, setToken] = useState("");
  const [user, setUser] = useState("");

  return (
    <BrowserRouter>
      <UserContext.Provider value={{ token, setToken, user, setUser }}>

        <Navbar />

        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Registration />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/addsession"
            element={
              <ProtectedRoute>
                <AddSession />
              </ProtectedRoute>
            }
          />
        </Routes>

      </UserContext.Provider>
    </BrowserRouter>
  );
}

export default App;
