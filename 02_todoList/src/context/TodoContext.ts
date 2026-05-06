import { createContext, useContext } from 'react';
import type { Todo } from '../types/Todo'

interface TodoContextType {
  todos: Todo[];
  addTodo: (content: string) => void;
  editTodo: (id:number, content: string) => void;
  toggleTodo: (id:number) => void;
  deleteTodo: (id:number) => void;
}

export const TodoContext = createContext<TodoContextType | null>(null);


// 커스텀 훅 (null 체크용)
export const useTodo = () => {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error("TodoContext 안에서 사용해야 합니다.")
  }
  return context
}
