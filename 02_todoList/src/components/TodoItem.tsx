
import { useContext } from 'react'
import type { Todo } from '../types/Todo'
import { useTodo } from '../context/TodoContext'

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({todo}:TodoItemProps) {
  const {deleteTodo, toggleTodo, editTodo} = useTodo();
  const {id, content, isDone, date} = todo;

  const handleToggle = () => {
    toggleTodo(id);
  };

  const handleDelete = () => {
    deleteTodo(id);
  };

  const handleEdit = () => {
    const newContent = prompt("수정할 내용을 입력하세요", content);
    if (newContent !== null && newContent.trim() !== "") {
      editTodo(id, newContent);
    }
  };

  return (
    <div className="todo-item">
      <input 
        type="checkbox" 
        id={`todo-${id}`} 
        checked={isDone} 
        onChange={handleToggle}
      />
      <label htmlFor={`todo-${id}`}></label>
      <div className='content-area'>
        <p className="content">{content}</p>
        <p className="date">{date}</p>
      </div>
      <button className="modify" onClick={handleEdit}>수정</button>
      <button className="delete" onClick={handleDelete}>삭제</button>
    </div>
  )
}
