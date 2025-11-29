import { useState, useRef } from 'react'
import './App.css'
import Header from './components/Header'
import TodoEditor from './components/TodoEditor'
import TodoList from './components/TodoList'

type TodoItem = {
  id: number;
  isDone: boolean;
  content: string;
  createdDate: number;
}

function App() {
  const [todo, setTodo] = useState<TodoItem[]>([]);
  const idRef = useRef<number>(1)

  const addTodo = (content: string) => {
    
    const newItem: TodoItem = {
      id: idRef.current,
      isDone: false,
      content,
      createdDate: new Date().getTime()
    };


    setTodo([newItem, ...todo]);
    idRef.current += 1;
  };

  const deleteTodo = (id: number) => {
    setTodo((prev) => prev.filter((it) => it.id !== id));
  }

  const onUpdateTodo = (id: number) => {
    setTodo((prev) => prev.map( it => it.id === id ? { ...it, isDone: !it.isDone} : it));
  }

  return (
    <>
      <div className='App'>
        <Header/>
        <TodoEditor addTodo={addTodo}/>
        <TodoList todo={todo} deleteTodo={deleteTodo} onUpdateTodo={onUpdateTodo}/>
      </div>
    </>
  )
}

export default App
