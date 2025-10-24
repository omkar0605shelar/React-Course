import { createContext } from "react"
import TodoItems from "../components/TodoItems";
import { useReducer } from "react";

export const TodoItemsContext = createContext({
  TodoItems:[],
  addNewItem : () => {},
  deleteItem : () => {}
});

const todoItemsReducer = (currentTodoItems, action) => {
  let newTodoItems = currentTodoItems;

  if(action.type === 'NEW_ITEM'){
    newTodoItems = [
      ...newTodoItems, {
        todoName:action.payload.todoName,
        dueDate:action.payload.dueDate,
      }
    ]
  }
  else if(action.type === 'DELETE_ITEM'){
    newTodoItems = currentTodoItems.filter((item) => {
      item.todoName!==action.payload.todoName;
    })
  }

  return newTodoItems;
};

const TodoItemsContextProvider = ({children}) => {
  const [todoItems, dispatchTodoItems] = useReducer(todoItemsReducer, []);

  const addNewItem = (itemName, itemDueDate) => {

    const newItemAction = {
      type: "NEW_ITEM",
      payload : {
        todoName:itemName, 
        dueDate:itemDueDate
      }
    }
    dispatchTodoItems(newItemAction);
  }

  const deleteItem = (todoItem) => {

    const deleteItemAction = {
      type:'DELETE_ITEM', 
      payload:{
        todoName:todoItem
      }
    }

    dispatchTodoItems(deleteItemAction);
  }

  return (
    <TodoItemsContext.Provider value={{
      todoItems,
      addNewItem,
      deleteItem
    }}>
      {children}
    </TodoItemsContext.Provider>
  )
}

export default TodoItemsContextProvider;