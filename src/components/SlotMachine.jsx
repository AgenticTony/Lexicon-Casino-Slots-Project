import { useSpin } from '../hooks/useSpin'
import Reel from './Reel'
import SpinButton from './SpinButton'
import WinBanner from './WinBanner'
import { SYMBOLS, CENTER_INDEX } from '../data/symbols'

export default function SlotMachine() {
  const { reelPositions, isSpinning, hasWon, spin } = useSpin()

  const getWinMessage = () => {
    if (!hasWon) return ''
    const middleSymbols = reelPositions.map(
      pos => SYMBOLS[(pos + CENTER_INDEX) % SYMBOLS.length]
    )
    const counts = {}
    middleSymbols.forEach(symbol => {
      counts[symbol] = (counts[symbol] || 0) + 1
    })
    const winningSymbol = Object.entries(counts).find(([_, count]) => count >= 2)?.[0]
    return `Winner! ${winningSymbol}${winningSymbol}`
  }

  return (
    <div className="slot-machine">
      <div className="reels-container">
        {reelPositions.map((position, index) => (
          <Reel
            key={index}
            position={position}
            isSpinning={isSpinning}
          />
        ))}
      </div>

      <SpinButton isSpinning={isSpinning} onSpin={spin} />

      <WinBanner show={hasWon} message={getWinMessage()} />
    </div>
  )
}
