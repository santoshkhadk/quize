import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"; // import CSS

export default function Login() {
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const login = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        { username, password }
      );

      localStorage.setItem("token", res.data.access);
      navigate("/game");

    } catch (err) {
      setError("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Math Quiz Login</h2>

      <input
        className="login-input"
        placeholder="Username"
        value={username}
        onChange={(e) => setUser(e.target.value)}
      />

      <input
        type="password"
        className="login-input"
        placeholder="Password"
        value={password}
        onChange={(e) => setPass(e.target.value)}
      />

      <button className="login-button" onClick={login}>Login</button>

      {error && <p className="login-error">{error}</p>}

      <p className="register-link">
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}
