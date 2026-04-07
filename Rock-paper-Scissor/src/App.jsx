import { useState } from "react";
import "./App.css";

export default function App() {
  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [result, setResult] = useState("");
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);
  const [matchWinner, setMatchWinner] = useState("");

  let handleClick = (move) => {
    if (matchWinner) return

    let computer = generateComputerMove()
    setUserMove(move)
    setComputerMove(computer)

    let currentResult = ""
    let newUserScore = userScore
    let newComputerScore = computerScore
    let newStreak = streak

    if (move === computer) {
      currentResult = "DRAW"
      newStreak = 0
    } else if (
      (move === "ROCK" && computer === "SCISSORS") ||
      (move === "PAPER" && computer === "ROCK") ||
      (move === "SCISSORS" && computer === "PAPER")
    ) {
      currentResult = "YOU WIN!"
      newUserScore += 1
      newStreak += 1
    } else {
      currentResult = "COMPUTER WINS!"
      newComputerScore += 1
      newStreak = 0
    }

    setResult(currentResult)
    setUserScore(newUserScore)
    setComputerScore(newComputerScore)
    setStreak(newStreak)

    let newHistory = [`You: ${Emojis[move]} CPU: ${Emojis[computer]} (${currentResult})`, ...history]
    setHistory(newHistory)

    if (newHistory.length === 7) {
      if (newUserScore > newComputerScore) {
        setMatchWinner("YOU")
      } else if (newComputerScore > newUserScore) {
        setMatchWinner("COMPUTER")
      } else {
        setMatchWinner("DRAW MATCH")
      }
    }
  }

  let Emojis = { "ROCK": "🪨", "PAPER": "📄", "SCISSORS": "✂️" }

  function generateComputerMove() {
    let rand = Math.random()
    if (rand < 0.33) {
      return "ROCK"
    } else if (rand < 0.67) {
      return "PAPER"
    } else {
      return "SCISSORS"
    }
  }

  let handleReset = () => {
    setUserMove("")
    setComputerMove("")
    setUserScore(0)
    setComputerScore(0)
    setResult("")
    setStreak(0)
    setHistory([])
    setMatchWinner("")
  }

  return (
    <div className="app-container">
      <h1 className="title">7 Round Battle!</h1>

      <div className="game-card">
        <h2 className={`winner-status ${matchWinner ? 'active' : ''}`}>
          Match Status: {matchWinner ? `Winner: ${matchWinner}` : "In Progress"}
        </h2>

        <div className="score-board">
          <div className="score-item">
            <p>COMPUTER</p>
            <p className="score-value">{computerScore}</p>
          </div>
          <div className="divider"></div>
          <div className="score-item">
            <p>YOU</p>
            <p className="score-value">{userScore}</p>
          </div>
        </div>

        <p className="streak">Streak: 🔥 {streak}</p>

        <div className="battle-arena">
          <span className="emoji-view">{Emojis[computerMove] || "❔"}</span>
          <span>:</span>
          <span className="emoji-view">{Emojis[userMove] || "❔"}</span>
        </div>

        <div className={`round-result ${result.includes('YOU') ? 'win' : result.includes('COMPUTER') ? 'loss' : ''}`}>
          {result}
        </div>

        <div className="controls">
          {Object.keys(Emojis).map(move => (
            <button
              key={move}
              className="move-btn"
              disabled={!!matchWinner}
              onClick={() => handleClick(move)}
            >
              {Emojis[move]}
            </button>
          ))}
        </div>

        <button className="reset-btn" onClick={handleReset}>
          RESET GAME
        </button>
      </div>

      <div className="history-section">
        <h3 className="history-title">
          <span>Match Log</span>
          <span>{history.length}/7 Rounds</span>
        </h3>
        <ul className="history-list">
          {history.map((item, index) => (
            <li key={index} className="history-item">
              <span className="history-round">Round {history.length - index}</span>
              <span className="history-content">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}