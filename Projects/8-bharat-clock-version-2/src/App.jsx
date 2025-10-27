import ClockSlogan from "./components/ClockSlogan"
import ClockHeading from "./components/ClockHeading"
import CurrentTime from "./components/CurrentTime"
import './App.css'

function App() {
  return (
    <div>
      <center>
        <ClockHeading></ClockHeading>
        <ClockSlogan />
        <CurrentTime></CurrentTime>
      </center>
      
      
    </div>
  )
}

export default App
