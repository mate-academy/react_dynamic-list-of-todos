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

export const App: React.FC = () => {
  const [allTodos, setAllTodos] = useState<Todo[]>([]);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<'all' | 'active' | 'completed'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    getTodos()
      .then(setAllTodos)
      .catch(error => setErrorMessage(error.message))
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const visibleTodos = allTodos.filter(todo => {
    const matchesStatus =
      status === 'all' ||
      (status === 'active' && !todo.completed) ||
      (status === 'completed' && todo.completed);

    const matchesQuery = todo.title
      .toLowerCase()
      .includes(query.trim().toLowerCase());

    return matchesStatus && matchesQuery;
  });

  const handleSelectedChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setStatus(event.target.value as 'all' | 'active' | 'completed');
  };

  const handleSearchQueryChange = (newQuery: string) => {
    setQuery(newQuery);
  };

  const handleSelectTodo = (todo: Todo | null) => {
    setSelectedTodo(todo);
  };

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                handleSelected={handleSelectedChange}
                handleFilter={handleSearchQueryChange}
              />
            </div>

            {errorMessage && (
              <div
                className="notification is-danger"
                data-cy="errorNotification"
              >
                {errorMessage}
              </div>
            )}

            <div className="block">
              {loading && <Loader />}
              <TodoList
                todos={visibleTodos}
                selectedTodo={selectedTodo}
                handleSelectedTodo={handleSelectTodo}
              />
            </div>
          </div>
        </div>
      </div>

      {selectedTodo !== null && (
        <TodoModal
          selectedTodo={selectedTodo}
          closeSelectedTodo={handleSelectTodo}
        />
      )}
    </>
  );
};
