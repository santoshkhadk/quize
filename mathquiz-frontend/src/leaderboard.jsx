import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Leaderboard() {
  const token = localStorage.getItem("token");
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/leaderboard/",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setLeaders(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div
      style={{
        width: "480px",
        margin: "50px auto",
        textAlign: "center",
        padding: "30px",
        border: "2px solid #4caf50",
        borderRadius: "12px",
        backgroundColor: "#f0fff0",
        boxShadow: "0 6px 25px rgba(0,0,0,0.15)",
      }}
    >
      <h2 style={{ color: "#4caf50", marginBottom: "25px" }}>🏆 Leaderboard</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: "25px",
          fontSize: "16px",
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                borderBottom: "2px solid #4caf50",
                padding: "10px",
                color: "#4caf50",
              }}
            >
              #
            </th>
            <th
              style={{
                borderBottom: "2px solid #4caf50",
                padding: "10px",
                color: "#4caf50",
              }}
            >
              User
            </th>
            <th
              style={{
                borderBottom: "2px solid #4caf50",
                padding: "10px",
                color: "#4caf50",
              }}
            >
              Total Score
            </th>
          </tr>
        </thead>
        <tbody>
          {leaders.map((l, i) => (
            <tr
              key={i}
              style={{
                backgroundColor: i % 2 === 0 ? "#e6ffe6" : "#f0fff0",
                fontWeight: i < 3 ? "bold" : "normal", // highlight top 3
              }}
            >
              <td style={{ padding: "10px" }}>{i + 1}</td>
              <td style={{ padding: "10px" }}>{l.username}</td>
              <td style={{ padding: "10px" }}>{l.total_score}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Link
        to="/game"
        style={{
          padding: "12px 30px",
          backgroundColor: "#4caf50",
          color: "white",
          fontSize: "16px",
          fontWeight: "bold",
          borderRadius: "8px",
          border: "2px solid #4caf50",
          textDecoration: "none",
          transition: "0.3s",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#45a049")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#4caf50")}
      >
        Play Again
      </Link>
    </div>
  );
}
