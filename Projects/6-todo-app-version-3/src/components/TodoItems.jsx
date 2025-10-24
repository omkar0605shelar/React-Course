import Todoitem from "./Todoitem";
import styles from './TodoItems.module.css';
import { TodoItemsContext } from "../store/todo-items-store";
import { useContext } from "react";

const TodoItems = ({onDeleteItem}) => {

  const {todoItems} = useContext(TodoItemsContext);

  return (
    <div className={styles['items-container']}>
      {todoItems.map((item) => (
        <Todoitem 
          key={item.todoName} 
          todoName={item.todoName} 
          todoDate={item.dueDate} 
        />
      ))}
    </div>
  );
};

export default TodoItems;