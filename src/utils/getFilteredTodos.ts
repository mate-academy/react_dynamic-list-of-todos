import { Status } from '../types/Status';
import { Todo } from '../types/Todo';

export const getFilteredTodos = (
  todos: Todo[],
  status: Status,
  query: string,
): Todo[] => {
  const normalizedQuery = query.trim().toLowerCase();

  return todos.filter(todo => {
    if (status === Status.Active && todo.completed) {
      return false;
    }

    if (status === Status.Completed && !todo.completed) {
      return false;
    }

    return todo.title.toLowerCase().includes(normalizedQuery);
  });
};
