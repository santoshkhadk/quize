import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Game() {
  const token = localStorage.getItem("token");

  const [questions, setQuestions] = useState([]);
  const [numQuestions, setNumQuestions] = useState(5);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState("");
  const [timer, setTimer] = useState(100);
  const [finished, setFinished] = useState(false);
  const [msg, setMsg] = useState("");
  const [started, setStarted] = useState(false);

  // ref for input to focus
  const inputRef = useRef(null);

  // Fetch questions from backend
  const fetchQuestions = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/questions?n=${numQuestions}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setQuestions(res.data);
      setStarted(true);
      setTimeout(() => inputRef.current?.focus(), 100); // focus first input
    } catch (err) {
      console.log(err);
    }
  };

  // Timer
  useEffect(() => {
    if (!started || finished) return;

    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 100);

    if (timer <= 0) nextQuestion();

    return () => clearInterval(interval);
  }, [timer, started, finished]);

  // Focus input on question change
  useEffect(() => {
    if (started && !finished) {
      inputRef.current?.focus();
    }
  }, [index, started, finished]);

  const nextQuestion = async () => {
    if (index >= questions.length) return;

    const correct = questions[index].answer;

    if (Number(answer) === correct) setScore((s) => s + 1);
    else setScore((s) => s - 1);

    setAnswer("");
    setTimer(100);

    if (index + 1 >= questions.length) {
      setFinished(true);
      await submitScore();
    } else {
      setIndex((i) => i + 1);
    }
  };

  // Submit score to backend
  const submitScore = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/submit-score/",
        { score },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMsg(res.data.message);
    } catch (err) {
      console.log(err);
      setMsg("Failed to submit score");
    }
  };

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      nextQuestion();
    }
  };

  // Initial screen
  if (!started)
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "50px",
          padding: "30px",
          width: "350px",
          marginLeft: "auto",
          marginRight: "auto",
          border: "2px solid #4caf50",
          borderRadius: "12px",
          backgroundColor: "#f0fff0",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ color: "#4caf50", marginBottom: "20px" }}>Start Quiz</h2>
        <label>
          Number of questions:{" "}
          <input
            type="number"
            min="1"
            max="20"
            value={numQuestions}
            onChange={(e) => setNumQuestions(Number(e.target.value))}
            style={{
              padding: "8px",
              width: "60px",
              border: "1px solid #4caf50",
              borderRadius: "5px",
              textAlign: "center",
            }}
          />
        </label>
        <br />
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#4caf50",
            color: "white",
            border: "2px solid #4caf50",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onClick={fetchQuestions}
        >
          Start Quiz
        </button>
      </div>
    );

  if (finished)
    return (
      <div
        style={{
          textAlign: "center",
          padding: "30px",
          width: "400px",
          margin: "50px auto",
          border: "2px solid #4caf50",
          borderRadius: "12px",
          backgroundColor: "#f0fff0",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ color: "#4caf50" }}>Game Finished!</h2>
        <h3>Your Score: {score}</h3>
        <p>{msg}</p>
        <Link
          to="/leaderboard"
          style={{
            marginTop: "15px",
            display: "inline-block",
            color: "#4caf50",
            fontWeight: "bold",
            textDecoration: "underline",
          }}
        >
          View Leaderboard
        </Link>
      </div>
    );

  // Quiz question screen
  return (
    <div
      style={{
        width: "400px",
        margin: "50px auto",
        textAlign: "center",
        padding: "25px",
        border: "2px solid #4caf50",
        borderRadius: "12px",
        backgroundColor: "#f0fff0",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ color: "#4caf50" }}>Score: {score}</h3>

      {/* Timer Bar */}
      <div
        style={{
          width: "100%",
          background: "#ccc",
          height: "15px",
          borderRadius: "10px",
          marginBottom: "15px",
          border: "1px solid #4caf50",
        }}
      >
        <div
          style={{
            width: `${timer}%`,
            background: "#4caf50",
            height: "100%",
            borderRadius: "10px",
            transition: "width 0.1s linear",
          }}
        />
      </div>

      <h2 style={{ color: "#333" }}>{questions[index].question}</h2>

      <input
        ref={inputRef}
        style={{
          padding: "10px",
          width: "80%",
          fontSize: "16px",
          border: "2px solid #4caf50",
          borderRadius: "6px",
          marginTop: "10px",
          textAlign: "center",
        }}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <br />
      <button
        style={{
          padding: "10px 20px",
          marginTop: "15px",
          fontSize: "16px",
          backgroundColor: "#4caf50",
          color: "white",
          border: "2px solid #4caf50",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "0.3s",
        }}
        onClick={nextQuestion}
      >
        Submit
      </button>

      <p style={{ marginTop: "20px" }}>
        <Link
          to="/leaderboard"
          style={{
            color: "#4caf50",
            fontWeight: "bold",
            textDecoration: "underline",
          }}
        >
          View Leaderboard
        </Link>
      </p>
    </div>
  );
}
