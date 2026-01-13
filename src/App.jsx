import SlotMachine from './components/SlotMachine'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Slot Machine</h1>
        <p>Match 2 or more symbols on the center line to win!</p>
      </header>
      <SlotMachine />
    </div>
  )
}

export default App
