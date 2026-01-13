export default function SpinButton({ isSpinning, onSpin }) {
  return (
    <button
      className="spin-button"
      disabled={isSpinning}
      onClick={onSpin}
      aria-label="Spin the reels"
    >
      {isSpinning ? 'Spinning...' : 'Spin'}
    </button>
  )
}
