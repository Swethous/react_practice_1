import './TodoItem.css'

type TodoItemProps = {
    id: number;
    isDone: boolean;
    content: string;
    createdDate: number;
    deleteTodo: (id: number) => void;
    onUpdateTodo: (id: number) => void;
}


const TodoItem = ({id, isDone, content, createdDate, deleteTodo, onUpdateTodo}: TodoItemProps) => {

    const deleteClick = () =>{
        deleteTodo(id);
    }
    const handleUpdate = () => {
        onUpdateTodo(id);
    }


    return (
        <div className='TodoItem'>
            <div className="checkbox_col">
                <input onChange={handleUpdate} checked={isDone} type="checkbox" />
            </div>
            <div className="title_col">{content}</div>
            <div className="date_col">{new Date(createdDate).toLocaleDateString()}</div>
            <div className="btn_col">
                <button onClick={deleteClick} >삭제</button>
            </div>
        </div>    
    )
}

export default TodoItem;