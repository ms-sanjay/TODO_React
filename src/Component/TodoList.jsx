import Todoitem from "./Todoitem";
import styles from "./TodoList.module.css";
export default function TodoList({todos , setTodos})
{
    return(
        <div className={styles.todoList}>
            {todos.map((item) => (
                    <Todoitem key={item} item={item} todos={todos} setTodos={setTodos} /> 
                ))}
        </div>
    );
}