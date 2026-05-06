import { useContext, useRef, useState } from 'react'
import type { Todo } from '../types/Todo'
import { useTodo } from '../context/TodoContext'




export default function TodoCreate() {
  const inputRef = useRef<HTMLInputElement>(null);
  const {addTodo} = useTodo();

  const handleAddClick = () => {
    if (!inputRef.current) return;

    const value = inputRef.current.value.trim();
    if (value === "") return;
    
    addTodo(inputRef.current.value);
    inputRef.current.value = '';
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddClick();
    }
  };

  return (
    <div className="todo-create">
      <input type="text" ref={inputRef} placeholder='추가할 할일을 입력하세요' onKeyDown={handleKeyDown} />
      <button onClick={handleAddClick}>추가</button>
    </div>
  )
}
