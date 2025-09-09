import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { TodoItem as TTodoItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Trash2Icon } from 'lucide-react';
import { useState } from 'react';

type TodoItemProps = {
  todo: TTodoItem;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
  editTodo: (id: string, newText: string) => void;
};

export default function TodoItem({
  todo,
  toggleTodo,
  removeTodo,
  editTodo,
}: TodoItemProps) {
  const [updatedTodo, setUpdatedTodo] = useState(todo.text);

  const handleSubmit = (formData: FormData) => {
    const text = formData.get('edit-todo')?.toString().trim();
    if (!text?.trim()) return;
    editTodo(todo.id, text);
    setUpdatedTodo(text);
  };
  return (
    <li className="flex w-full items-center gap-2 border-b">
      <Checkbox
        checked={todo.isCompleted}
        onCheckedChange={() => toggleTodo(todo.id)}
      />

      <p
        className={cn(
          'w-full',
          todo.isCompleted && 'text-muted-foreground line-through',
        )}
      >
        {todo.text}
      </p>
      <div className="ml-auto flex items-center gap-2">
        <Dialog>
          <DialogTrigger className="hover:underline">Edit</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Todo</DialogTitle>
              <DialogDescription>
                Please enter the new text for the todo item.
              </DialogDescription>
            </DialogHeader>
            <form action={handleSubmit}>
              <Input
                type="text"
                name="edit-todo"
                value={updatedTodo}
                onChange={(e) => setUpdatedTodo(e.target.value)}
                className="mb-4"
              />
              <DialogFooter className="mt-4">
                <DialogClose asChild>
                  <Button type="button" variant={'outline'}>
                    Cancel
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button type="submit">Edit</Button>
                </DialogClose>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <Button
          variant={'ghost'}
          size={'icon'}
          onClick={() => removeTodo(todo.id)}
        >
          <Trash2Icon className="text-destructive size-4" />
        </Button>
      </div>
    </li>
  );
}
