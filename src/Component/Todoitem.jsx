
import styles from './TodoItem.module.css';
export default function Todoitem({item,todos,setTodos})
{
    function handle(item)
    {
        console.log(item);
        setTodos(todos.filter((todo)=>todo!==item));
    }
    return(
        <div className={styles.container}>
        <div className={styles.item}>
            {item}
        </div>
        <span >
            <button className={styles.btn} onClick={()=>handle(item)}> X </button>
        </span>
        </div>
    );
}