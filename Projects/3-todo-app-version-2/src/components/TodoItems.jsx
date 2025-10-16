import Todoitem from "./Todoitem";
import styles from './TodoItems.module.css';

const TodoItems = ({ todoItems }) => {
  return (
    <div className={styles['items-container']}>
      {todoItems.map((item) => (
        <Todoitem 
          key={item.name} 
          todoName={item.name} 
          todoDate={item.dueDate} 
        />
      ))}
    </div>
  );
};

export default TodoItems;
