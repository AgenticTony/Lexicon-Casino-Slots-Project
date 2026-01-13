import { SYMBOLS, VISIBLE_SYMBOLS, CENTER_INDEX } from '../data/symbols'

export default function Reel({ position, isSpinning }) {
  // Calculate which symbols to display based on position
  const getVisibleSymbols = () => {
    const symbols = []
    for (let i = 0; i < VISIBLE_SYMBOLS; i++) {
      const index = (position + i) % SYMBOLS.length
      symbols.push({
        symbol: SYMBOLS[index],
        isCenter: i === CENTER_INDEX
      })
    }
    return symbols
  }

  const visibleSymbols = getVisibleSymbols()

  return (
    <div className="reel">
      <div
        className={`reel-symbols ${isSpinning ? 'spinning' : ''}`}
        style={{
          transform: isSpinning ? 'translateY(0)' : 'translateY(0)',
        }}
      >
        {visibleSymbols.map((item, index) => (
          <div
            key={index}
            className={`reel-symbol ${item.isCenter ? 'center' : ''}`}
          >
            {item.symbol}
          </div>
        ))}
      </div>
    </div>
  )
}
