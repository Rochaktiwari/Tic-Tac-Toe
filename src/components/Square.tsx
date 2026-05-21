import MarkX from './MarkX'
import MarkO from './MarkO'

type SquareValue = 'X' | 'O' | null

interface SquareProps {
  value: SquareValue
  index: number
  onClick: () => void
  isWinning: boolean
}

export default function Square({ value, index, onClick, isWinning }: SquareProps) {
  const base = "w-24 h-24 sm:w-28 sm:h-28 rounded-2xl flex items-center justify-center transition-all duration-200 cursor-pointer border border-white/5 disabled:cursor-default"
  const empty = "bg-[#0c0c0c] hover:bg-[#151515] hover:border-white/20 hover:-translate-y-0.5 shadow-inner shadow-white/5"
  const filled = "bg-[#111] shadow-inner shadow-black/50"
  const win = "!bg-[#FFD13B]/10 !border-[#FFD13B]/50 animate-pulse-glow"
  const delay = index * 0.04

  return (
    <button
      className={`${base} ${value ? filled : empty} ${isWinning ? win : ''} animate-scale-in`}
      style={{ animationDelay: `${delay}s` }}
      onClick={onClick}
      disabled={!!value}
      aria-label={`Cell ${index}, ${value || 'empty'}`}
    >
      {value === 'X' && <MarkX />}
      {value === 'O' && <MarkO />}
    </button>
  )
}
