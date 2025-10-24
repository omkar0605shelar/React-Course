import styles from './AddTodo.module.css';
import { useContext } from 'react';
import { TodoItemsContext } from '../store/todo-items-store';
import { IoMdAdd } from "react-icons/io";
import { useRef } from 'react';

function AddTodo() {
  const {addNewItem} = useContext(TodoItemsContext);
  const todoNameElement = useRef();
  const dueDateElement = useRef();

  const handleAddButtonClick = (event) => {
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElement.current.value;
    todoNameElement.current.value='';
    dueDateElement.current.value='';
    addNewItem(todoName, dueDate);
  }

  return ( 
    <div className="container text-center">
      <form className="row kg-row" onSubmit={handleAddButtonClick}>
        <div className="col-6">
          <input 
            type="text" 
            placeholder="Enter todo" 
            ref={todoNameElement}
            className={styles['input-todo']} 
          />
        </div>
        <div className="col-4">
          <input 
            type="date" 
            ref={dueDateElement}
            className={styles['input-todo']} 
          />
        </div>
        <div className="col-2">
          <button 
          type="submit"
          className="btn btn-success kg-button"
          >
            <IoMdAdd />
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTodo;
