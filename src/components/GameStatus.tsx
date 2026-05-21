type Player = 'X' | 'O'

interface GameStatusProps {
  winner: Player | null
  xIsNext: boolean
  draw: boolean
}

export default function GameStatus({ winner, xIsNext, draw }: GameStatusProps) {
  if (winner) {
    const color = winner === 'X' ? 'text-[#FFD13B]' : 'text-white'
    return (
      <div className="text-center mb-6 animate-scale-in">
        <span className={`text-xl font-mono font-bold ${color}`}>&lt;{winner} /&gt;</span>
        <span className="text-[#FFD13B] font-serif-display font-semibold italic text-xl ml-2">wins!</span>
      </div>
    )
  }

  if (draw) {
    return (
      <div className="text-center mb-6 animate-scale-in">
        <span className="text-white/50 font-mono text-sm uppercase tracking-widest">Draw</span>
      </div>
    )
  }

  const color = xIsNext ? 'text-[#FFD13B]' : 'text-white'
  return (
    <div className="text-center mb-6">
      <span className={`text-base font-mono font-bold ${color}`}>&lt;{xIsNext ? 'X' : 'O'} /&gt;</span>
      <span className="text-white/40 text-sm ml-2 font-mono uppercase tracking-widest">Turn</span>
    </div>
  )
}
