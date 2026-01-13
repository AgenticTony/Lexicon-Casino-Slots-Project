import { useState, useCallback, useRef } from 'react'
import { SYMBOLS, CENTER_INDEX } from '../data/symbols'

export function useSpin() {
  // Track reel positions with ref to avoid re-renders during animation
  const reelPositionsRef = useRef([0, 0, 0])

  // Trigger re-renders only when needed (start/end of spin)
  const [isSpinning, setIsSpinning] = useState(false)
  const [hasWon, setHasWon] = useState(false)
  const [positionUpdateKey, setPositionUpdateKey] = useState(0)

  // Expose current positions for rendering
  const reelPositions = reelPositionsRef.current

  const spin = useCallback(() => {
    setIsSpinning(true)
    setHasWon(false)

    // Generate random stop positions for each reel
    const newPositions = [
      Math.floor(Math.random() * SYMBOLS.length),
      Math.floor(Math.random() * SYMBOLS.length),
      Math.floor(Math.random() * SYMBOLS.length),
    ]

    // Simulate spin duration - stop reels sequentially
    setTimeout(() => {
      // Update positions via ref (no re-render)
      reelPositionsRef.current = newPositions

      // Trigger re-render to show new positions
      setPositionUpdateKey(prev => prev + 1)

      setIsSpinning(false)

      // Check for win after reels stop
      const middleSymbols = newPositions.map(
        pos => SYMBOLS[(pos + CENTER_INDEX) % SYMBOLS.length]
      )

      // Count occurrences of each symbol
      const counts = {}
      middleSymbols.forEach(symbol => {
        counts[symbol] = (counts[symbol] || 0) + 1
      })

      // Win if any symbol appears 2 or more times
      const won = Object.values(counts).some(count => count >= 2)
      setHasWon(won)
    }, 1500)
  }, [])

  return { reelPositions, isSpinning, hasWon, spin, positionUpdateKey }
}
