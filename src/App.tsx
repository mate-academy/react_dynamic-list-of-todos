/* eslint-disable max-len */
import React, { useEffect, useState } from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import { TodoModal } from './components/TodoModal';
import { Loader } from './components/Loader';
import { getTodos } from './api';
import { Todo } from './types/Todo';
import { Status } from './types/Status';

function getVisibleTodos(todos: Todo[], status: Status, query: string): Todo[] {
  const normalizedQuery: string = query.trim().toLowerCase();

  return todos.filter((todo: Todo) => {
    const matchesQuery: boolean = todo.title
      .toLowerCase()
      .includes(normalizedQuery);

    switch (status) {
      case Status.Completed:
        return todo.completed && matchesQuery;

      case Status.Active:
        return !todo.completed && matchesQuery;

      default:
        return matchesQuery;
    }
  });
}

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [status, setStatus] = useState<Status>(Status.All);
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    getTodos()
      .then((loadedTodos: Todo[]) => setTodos(loadedTodos))
      .finally(() => setIsLoading(false));
  }, []);

  const visibleTodos: Todo[] = getVisibleTodos(todos, status, query);

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                status={status}
                query={query}
                onStatusChange={setStatus}
                onQueryChange={setQuery}
              />
            </div>

            <div className="block">
              {isLoading ? (
                <Loader />
              ) : (
                <TodoList
                  todos={visibleTodos}
                  selectedTodoId={selectedTodo?.id}
                  onSelect={setSelectedTodo}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {selectedTodo && (
        <TodoModal todo={selectedTodo} onClose={() => setSelectedTodo(null)} />
      )}
    </>
  );
};
