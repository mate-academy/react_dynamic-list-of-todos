/* eslint-disable max-len */
import React, { useMemo } from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import { Todo } from './types/Todo';
import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import { TodoModal } from './components/TodoModal';
import { Loader } from './components/Loader';
import { getTodos } from './api';

export const App: React.FC = () => {
  const [todos, setTodos] = React.useState<Todo[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [selectedTodo, setSelectedTodo] = React.useState<Todo | null>(null);
  const [search, setSearch] = React.useState<string>('');
  const [status, setStatus] = React.useState<string>('all');

  const handleSearch = (query: string) => {
    setSearch(query);
  };

  const handleStatusChange = (newStatus: string) => {
    setStatus(newStatus);
  };

  React.useEffect(() => {
    setLoading(true);
    getTodos().then(todosFromServer => {
      setTodos(todosFromServer);
      setLoading(false);
    });
  }, []);

  const handleClose = () => {
    setSelectedTodo(null);
  };

  const visibleTodos = useMemo(() => {
    return todos.filter(todo => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus =
        status === 'all' ||
        (status === 'active' && !todo.completed) ||
        (status === 'completed' && todo.completed);

      return matchesSearch && matchesStatus;
    });
  }, [todos, search, status]);

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                search={search}
                onSearch={handleSearch}
                status={status}
                onStatusChange={handleStatusChange}
              />
            </div>

            <div className="block">
              {loading ? (
                <Loader />
              ) : (
                <TodoList
                  selectedTodo={selectedTodo}
                  todos={visibleTodos}
                  onSelect={setSelectedTodo}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {selectedTodo && <TodoModal todo={selectedTodo} onClose={handleClose} />}
    </>
  );
};
