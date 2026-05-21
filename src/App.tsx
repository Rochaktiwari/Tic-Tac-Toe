import { useState, useCallback } from 'react'
import Board from './components/Board'
import GameStatus from './components/GameStatus'

type Player = 'X' | 'O'
type SquareValue = Player | null
type Score = Record<'X' | 'O' | 'draw', number>

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

interface GameResult {
  winner: Player
  line: number[]
}

function calculateWinner(squares: SquareValue[]): GameResult | null {
  for (const line of WIN_LINES) {
    const [a, b, c] = line
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a] as Player, line }
    }
  }
  return null
}

function App() {
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [score, setScore] = useState<Score>({ X: 0, O: 0, draw: 0 })

  const result = calculateWinner(squares)
  const winner = result?.winner ?? null
  const winningLine = result?.line ?? null
  const isDraw = !winner && squares.every(Boolean)

  const handleClick = useCallback((i: number) => {
    if (winner || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    setSquares(next)

    const newResult = calculateWinner(next)
    if (newResult) {
      setScore(prev => ({ ...prev, [newResult.winner]: prev[newResult.winner] + 1 }))
    } else if (next.every(Boolean)) {
      setScore(prev => ({ ...prev, draw: prev.draw + 1 }))
    }

    setXIsNext(!xIsNext)
  }, [squares, xIsNext, winner, setScore, setSquares, setXIsNext])

  const reset = useCallback(() => {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }, [])

  return (
    <div className="min-h-screen flex flex-col font-sans relative overflow-hidden">


      <main className="flex-grow flex flex-col items-center justify-center px-5 py-12">
        <header className="text-center mb-12 max-w-2xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#FFD13B]/30 bg-[#FFD13B]/10 text-[#FFD13B] text-xs font-mono mb-8 uppercase tracking-widest">
            <span>⚡ PLAY WITH INTENTION</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-serif-display font-bold text-white tracking-tight leading-tight">
            Play with <br/><span className="text-[#FFD13B] italic">intention.</span>
          </h1>
          <p className="text-white/40 mt-8 text-sm sm:text-base font-serif-display max-w-lg mx-auto">
            A lightweight utility-first tic-tac-toe framework powered by React — drop in a mark and start winning instantly.
          </p>
        </header>

        <div className="w-full max-w-[420px] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="bg-[#111] backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
             <GameStatus winner={winner} xIsNext={xIsNext} draw={isDraw} />
             <div className="mt-6">
               <Board squares={squares} winningLine={winningLine} onSquareClick={handleClick} />
             </div>
          </div>
          <div className="mt-6 flex justify-center">
            <button
              className="bg-[#FFD13B] text-black font-semibold text-sm px-8 py-3 rounded-md hover:bg-yellow-400 transition-colors cursor-pointer shadow-lg shadow-[#FFD13B]/20 w-full"
              onClick={reset}
            >
              Reset Game ↗
            </button>
          </div>
        </div>

        {/* Code snippet style score board */}
        <div className="mt-16 w-full max-w-2xl flex flex-col items-center gap-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-white/30 text-xs font-mono uppercase tracking-widest">SCOREBOARD - KEEP TRACK OF WINS</p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
             <div className="flex-1 sm:w-48 bg-[#0c0c0c] border border-white/10 rounded-lg p-4 flex items-center justify-between">
                <span className="text-[#FFD13B] font-mono text-xs">{"<span score='X'>"}</span>
                <span className="text-white text-xl font-bold font-mono">{score.X}</span>
             </div>
             <div className="flex-1 sm:w-48 bg-[#0c0c0c] border border-white/10 rounded-lg p-4 flex items-center justify-between">
                <span className="text-white/50 font-mono text-xs">{"<span score='draw'>"}</span>
                <span className="text-white text-xl font-bold font-mono">{score.draw}</span>
             </div>
             <div className="flex-1 sm:w-48 bg-[#0c0c0c] border border-white/10 rounded-lg p-4 flex items-center justify-between">
                <span className="text-[#FFD13B] font-mono text-xs">{"<span score='O'>"}</span>
                <span className="text-white text-xl font-bold font-mono">{score.O}</span>
             </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App

