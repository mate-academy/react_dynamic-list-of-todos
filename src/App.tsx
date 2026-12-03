/* eslint-disable max-len */
import React, { useEffect, useState } from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import { TodoModal } from './components/TodoModal';
import { Loader } from './components/Loader';
import { Todo } from './types/Todo';
import { getTodos, getUser } from './api';
import { User } from './types/User';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [loadingModal, setLoadingModal] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [query, setQuery] = useState('');

  const handleSetQuery = (value: string) => {
    setQuery(value);
  };

  useEffect(() => {
    getTodos()
      .then(data => {
        setTodos(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (selectedTodo) {
      setLoadingModal(true);
      getUser(selectedTodo.userId)
        .then(data => {
          setUser(data);
        })
        .catch(err => {
          setError(err);
        })
        .finally(() => {
          setLoadingModal(false);
        });
    }
  }, [selectedTodo]);

  const filteredTodos = todos.filter(todo => {
    if (
      filter === 'all' &&
      todo.title.toLowerCase().includes(query.toLowerCase())
    ) {
      return true;
    } else if (
      filter === 'active' &&
      todo.title.toLowerCase().includes(query.toLowerCase())
    ) {
      return !todo.completed;
    } else if (
      filter === 'completed' &&
      todo.title.toLowerCase().includes(query.toLowerCase())
    ) {
      return todo.completed;
    }

    return false;
  });

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                filter={filter}
                setFilter={setFilter}
                setQuery={handleSetQuery}
                query={query}
              />
            </div>

            <div className="block">
              {error && <p>Something went wrong</p>}
              {loading && <Loader />}

              {!loading && !error && (
                <TodoList
                  todos={filteredTodos}
                  setSelectedTodo={setSelectedTodo}
                  selectedTodo={selectedTodo}
                />
              )}
            </div>
          </div>
          </div>
        </div>

      {selectedTodo && (
        <TodoModal
          selectedTodo={selectedTodo}
          setSelectedTodo={setSelectedTodo}
          user={user}
          loadingModal={loadingModal}
        />
      )}
    </>
  );
};
