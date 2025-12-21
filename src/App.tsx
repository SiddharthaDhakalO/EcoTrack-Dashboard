
import Header from './components/Header'
import StateCard from './components/StateCard'
function App() {
  return (
    <div>
      <Header />
      <main>
      <h1>Eco Terack</h1>
      <p>A web based platform to track your carbon footprint</p>
      <StateCard label="Trees Planted" value="1000" unit="kg"></StateCard>
      </main>

    </div>
  )
}

export default App
