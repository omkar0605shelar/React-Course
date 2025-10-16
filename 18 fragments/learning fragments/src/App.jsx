import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import FoodItems from "./components/FoodItems";
import ErrorMessage from './components/ErrorMessage';

function App() {
  let foodItems = ['Dal', 'Green Vegetables', 'Roti'];
  return (
    <>
      <div className="mb-3">
        <h3 className="food-heading">
          Healthy Food
        </h3>
      </div>
      <ErrorMessage items={foodItems}></ErrorMessage>
      <FoodItems items={foodItems}></FoodItems>
    </>
  );
}

export default App;