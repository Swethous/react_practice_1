import { useState,useRef } from "react"
import "./TodoEditor.css"

type TodoEditorProps = {
    addTodo: (content: string) => void;
}

const TodoEditor = ({addTodo}: TodoEditorProps) => {
    const [content, setcontent] = useState<string>("");
    const inputRef = useRef<HTMLInputElement>(null);

    const onChangeContent = (e: React.ChangeEvent<HTMLInputElement>) => {
        setcontent(e.target.value);
    }

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if(e.key === "Enter"){
            onSubmit();
        }
    }

    const onSubmit = () => {
        if(!content.trim()){
            inputRef.current?.focus();
            return;
        }
        addTodo(content);
        setcontent("");
    }

    return (
        <div className="TodoEditor">
            <h4>새로운 Todo 작성하기 ✏️</h4>
            <div className="editor_wrapper">
                <input value={content} onChange={onChangeContent} onKeyDown={onKeyDown} ref={inputRef} placeholder="새로운 Todo..." />
                <button onClick={onSubmit}>추가</button>
            </div>
        </div>
    )
}

export default TodoEditor;