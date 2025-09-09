'use client';

import { useTodoContext } from '@/components/providers/todo-context-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import TodoItem from './_components/todo-item';

export default function Home() {
  const {
    addTodo,
    todos,
    toggleTodo,
    removeTodo,
    editTodo,
    filter,
    setFilter,
  } = useTodoContext();
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (formData: FormData) => {
    const text = formData.get('todo')?.toString().trim();
    if (!text?.trim()) return;
    addTodo(text);
    setNewTodo('');
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });

  return (
    <div className="">
      <form action={handleSubmit} className="mb-4 flex items-center gap-2">
        <Input
          type="text"
          name="todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a todo"
          autoFocus
        />
        <Button type="submit" className="">
          Add
        </Button>
      </form>
      <div className="mb-4 flex items-center gap-2">
        {(['all', 'active', 'completed'] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? 'default' : 'outline'}
            onClick={() => setFilter(f)}
            className="capitalize"
          >
            {f}
          </Button>
        ))}
      </div>
      {todos.length === 0 ? (
        <p className="text-center text-gray-500">No todos yet.</p>
      ) : (
        <ul className="flex flex-col gap-1">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              removeTodo={removeTodo}
              editTodo={editTodo}
            />
          ))}
        </ul>
      )}
      <ul></ul>
    </div>
  );
}
