import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./login";
import Game from './game';
import Register from "./register";
import Leaderboard from "./leaderboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} />
        <Route path="/game" element={<Game />} />
        <Route path='leaderboard' element={<Leaderboard></Leaderboard>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
