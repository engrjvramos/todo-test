export type TodoItem = {
  id: string;
  text: string;
  isCompleted: boolean;
};

export type Filter = 'all' | 'active' | 'completed';
