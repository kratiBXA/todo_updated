import React from 'react';
import type { Todo } from '../types/todo';
import { useTodos } from '../Context/TodoContext';

const TodoItem: React.FC<{ todo: Todo }> = ({ todo }) => {
  const { toggleTodo, removeTodo } = useTodos();

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button onClick={() => removeTodo(todo.id)}>
        Delete
      </button>
    </li>
  );
};

export default TodoItem;
