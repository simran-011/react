
import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';
export default function Todo() {
    let [todos, setTodos] = useState([{task: "sample-task", id:uuidv4(), isDone: false}]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodos((prevTodo)=> {
            return [...prevTodo, {task: newTodo, id:uuidv4(), isDone: false}]
        })
        setNewTodo("");
    }

    let updateTodoList = (event) => {
        setNewTodo(event.target.value)
    }

    let deleteTodo = (id) => {
        let newTodoFilter = todos.filter((todo)=> todo.id != id);
        setTodos(newTodoFilter);
    }

    let changeToLower = () => {
        setTodos((todos)=> 
            todos.map((todo)=> ({
                
                    ...todo, task: todo.task.toLowerCase()
            
            }))
        );
    }

    let markAsDoneAll = ()=> {
        
        setTodos((prevTodo)=> {
            return prevTodo.map(
                (todo)=> {
                   if(todo.isDone == false) {
                      return {
                        ...todo, isDone: true
                      }
                        
                   } else {
                    return todo;
                   }
            })
        })
    }

    let markAsDoneOne = (id) => {
         setTodos((prevTodo)=> {
           return  prevTodo.map((todo)=> {
                if(todo.id == id) {
                    return {
                        ...todo, isDone:  true
                    }
                    
                } else {
                    return todo;
                }
            })
         })
    }
    
    let changeUpperCaseOne = (id)=> {
        setTodos((pervTodo)=> {
            return pervTodo.map(
                (todo)=> {
                    if(todo.id == id) {
                        return {
                            ...todo, task: todo.task.toUpperCase()
                        };
                    } else {
                        return todo
                    }
                }
            )
        })
    }
    
    return (
        <div>
            <input placeholder="enter your task" value={newTodo} onChange={updateTodoList} />
            <button onClick={addNewTask}>Add</button>
            <br></br><br></br><br></br>
            <hr></hr>
            <h3>Todo list</h3>
            <br></br>
            <ul>
                {
                    todos.map((todo) => (
                        
                      
                        <li key={todo.id} style={{textDecoration: todo.isDone? 'line-through':'none'}}>{todo.task}
                        <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
                        <button onClick={()=>markAsDoneOne(todo.id)} style={{textDecoration: todo.isDone? 'line-through':'none'}}>Mark as done</button>
                        </li>
                       
                    ))
                }
            </ul>

            <button onClick={markAsDoneAll}>Make all mark As done</button>
        </div>
    )
}
