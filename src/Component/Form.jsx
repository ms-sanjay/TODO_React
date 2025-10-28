import React, {useState} from 'react';
import styles from './Form.module.css';
export default function Form({todos, setTodos})
{
    const [todo, setTodo] = useState("");
    
    function handle(e) {
            e.preventDefault();
            setTodos([...todos, todo]);
            setTodo("");
    }
    return(
        <div className={styles.container}>
            <form className = {styles.form}onSubmit={handle}>
                <input placeholder="Enter TODO List" className={styles.box} type="text" value={todo} 
                onChange={(e) => setTodo(e.target.value)}
                />
                <button className={styles.button}>Add</button>
            </form>
        </div>
    );
}