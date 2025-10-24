import AppName from "./components/AppName"
import AddTodo from "./components/AddTodo"
import TodoItems from "./components/TodoItems"
import  TodoItemsContextProvider  from "./store/todo-items-store";
import WelcomeMessage from "./components/WelcomeMessage";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./App.css"; 



function App() {
  return (
    <TodoItemsContextProvider>    
      <center className="todo-container">
        <AppName />
        <AddTodo />
        <WelcomeMessage />
        <TodoItems />
      </center>
    </TodoItemsContextProvider>
  )
}

export default App;
