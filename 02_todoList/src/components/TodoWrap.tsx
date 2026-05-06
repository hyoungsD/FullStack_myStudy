
import { TodoContext } from '../context/TodoContext'
import type { Todo } from '../types/Todo'
import '../styles/Todo.css'

import TodoCreate from "./TodoCreate"
import TodoList from "./TodoList"
import { useRef, useState } from 'react'

interface TodoProps {
  todo : Todo;
}

const todosMokup = [
  {id: 1, isDone: false, content: '그림그리기', date: '2026-05-10'},
  {id: 2, isDone: false, content: '색칠하기', date: '2026-05-10'},
  {id: 3, isDone: false, content: '글쓰기', date: '2026-05-10'},
]


export default function TodoWrap() {
  const [todos, setTodos] = useState<Todo[]>(todosMokup);
  const idRef = useRef(todos.length + 1);

  const addTodo = (content: string) => {
    const newItem = {
      id: idRef.current++,
      isDone: false,
      content,
      date: new Date().toLocaleString()
    };
    setTodos(prev => [newItem, ...prev])
  }

  const editTodo = (targetId: number, content:string) => {
    setTodos(prev => 
      prev.map(todo => 
        (todo.id === targetId) ? {...todo, content} : todo
      )
    )
  }

  const deleteTodo = (targetId: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== targetId))
  }

  const toggleTodo = (targetId: number) => {
    setTodos(prev => 
      prev.map(todo => todo.id === targetId ? {...todo, isDone: !todo.isDone}: todo)
    )
  }

  return (
    <TodoContext.Provider value={{ todos, addTodo, editTodo, deleteTodo, toggleTodo }}>
      <main className="todo-wrap">
        <TodoCreate />
        <TodoList todos={todos} />
      </main>
    </TodoContext.Provider>
  )
}
