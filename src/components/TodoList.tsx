import './TodoList.css'
import TodoItem from './TodoItem';
import { useState } from 'react';

type TodoItem = {
    id: number;
    isDone:boolean;
    content: string;
    createdDate: number;
}

type TodoListProps = {
    todo: TodoItem[];
    deleteTodo: (id: number) => void;
    onUpdateTodo: (id: number) => void;
}


const TodoList = ({todo, deleteTodo, onUpdateTodo}: TodoListProps) => {
    const [search, setsearch] = useState<string>("");

    const SearchBar = (e: React.ChangeEvent<HTMLInputElement>) => {
        setsearch(e.target.value)
    };

    const getSearchResult = () => {
        return search === "" ? todo : todo.filter((it) => it.content.toLocaleLowerCase().includes(search.toLocaleLowerCase()));
        
    }

    return (
        <div className='TodoList'>
            <h4>Todo List 📋 </h4>
            <input value={search} onChange={SearchBar} placeholder='검색어를 입력하세요' className="searchbar" />
            <div className="list_wrapper">
                {getSearchResult().map((it) => (
                    <TodoItem key={it.id} {...it} deleteTodo={deleteTodo} onUpdateTodo={onUpdateTodo}/>
                ))}
            </div>
        </div>  
    );
}

export default TodoList;