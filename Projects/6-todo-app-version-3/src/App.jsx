import AppName from "./components/AppName"
import AddTodo from "./components/AddTodo"
import TodoItems from "./components/TodoItems"
import WelcomeMessage from "./components/WelcomeMessage";
import { useState } from "react";

import "./App.css";

function App() {

  const [todoItems, setTodoItems] = useState([]);
  
  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`New item added : ${itemName}, ${itemDueDate}`)
    const newTodoItems = [...todoItems, 
      {todoName: itemName, dueDate : itemDueDate}
    ]; 
    setTodoItems(newTodoItems);
  }

  const handleDeleteItem = (todoItem) => {
    const newTodoItems = todoItems.filter(item => {
      item.todoName !== todoItem
    })
    setTodoItems(newTodoItems)
  }

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo onNewItem={handleNewItem}/>
      {todoItems.length === 0 && <WelcomeMessage />}
      <TodoItems todoItems={todoItems} onDeleteItem={handleDeleteItem}></TodoItems>
      
    </center>
  )
}

export default App
