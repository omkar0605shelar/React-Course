import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import FoodItems from "./components/FoodItems";
import ErrorMessage from './components/ErrorMessage';
import Container from './components/Container';
import FoodInput from "./components/FoodInput";
import { useState } from "react";

function App() {
  let [foodItems, setFoodItems] = useState(['Dal', 'Green Vegetables'])

  const onKeyDown = (event) => {
    if(event.key === 'Enter'){
      let newFoodItem = event.target.value;
      let newFoodItems = [...foodItems, newFoodItem]; 
      setFoodItems(newFoodItems);
    }
  }; 

  return (
    <>
      <Container>
        <h3 className="food-heading">
          Healthy Food
        </h3>
        <FoodInput handleKeyDown = {onKeyDown}></FoodInput>
        <ErrorMessage items={foodItems}></ErrorMessage>
        <FoodItems items={foodItems}></FoodItems>
      </Container>

    </>
  );
}

export default App;