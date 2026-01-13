export default function WinBanner({ show, message }) {
  if (!show) return null

  return (
    <div className={`win-banner ${show ? 'show' : 'hidden'}`}>
      {message}
    </div>
  )
}
