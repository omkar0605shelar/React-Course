import Todoitem from "./Todoitem";
import styles from './TodoItems.module.css';

const TodoItems = ({ todoItems , onDeleteItem}) => {
  return (
    <div className={styles['items-container']}>
      {todoItems.map((item) => (
        <Todoitem 
          key={item.name} 
          todoName={item.todoName} 
          todoDate={item.dueDate} 
          onDeleteItem={onDeleteItem}
        />
      ))}
    </div>
  );
};

export default TodoItems;
