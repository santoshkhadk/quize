import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css"; // import CSS

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/register/",
        { username, password }
      );
      setMsg(res.data.message);

      // redirect to login after success
      setTimeout(() => navigate("/"), 1500);

    } catch (err) {
      setMsg(err.response?.data?.error || "Error");
    }
  };

  return (
    <div className="register-container">
      <h2 className="register-title">Register</h2>

      <input
        className="register-input"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        className="register-input"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="register-button" onClick={register}>
        Register
      </button>

      {msg && <p className="register-msg">{msg}</p>}

      <p className="login-link">
        Already have an account? <Link to="/">Login here</Link>
      </p>
    </div>
  );
}
