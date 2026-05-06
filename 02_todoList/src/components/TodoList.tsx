
import { useState } from 'react'
import type { Todo } from '../types/Todo'
import TodoItem from "./TodoItem"

interface todoListProps {
  todos : Todo[];
}

export default function TodoList({todos}:todoListProps) {
  const [filter, setFilter] = useState<'all' | 'done' | 'notDone'>('all');
  
  const filteredTodos = todos.filter(todo => {
    if (filter === 'done') return todo.isDone;
    if (filter === 'notDone') return !todo.isDone;
    return true;
  });

  return (
    <div className="todo-list">
      <div className='todo-filter'>
        <button 
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'active' : ''}
        >
          All
        </button>
        <button 
          onClick={() => setFilter('done')}
          className={filter === 'done' ? 'active' : ''}
        >
          완료됨
        </button>
        <button 
          onClick={() => setFilter('notDone')}
          className={filter === 'notDone' ? 'active' : ''}
        >
          진행중
        </button>
        <p className='total'>총 <strong>{filteredTodos.length}</strong>개</p>
      </div>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
