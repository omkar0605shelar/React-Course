import KgButton from './KgButton.jsx'
import Hello from './Hello.jsx';
import Random from './Random.jsx';
function App() {
  return (
  <div>
    <h1>
      This is the best react course
    </h1>
    <Hello />

    {/* Reusable components */}
    <Random></Random>
    <Random></Random>
    <Random></Random>
    <Random></Random>
    <Random></Random>
  </div>
  );
}

export default App; 