/* eslint-disable max-len */
import React, { useEffect, useState } from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import { Todo } from './types/Todo';

import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import { TodoModal } from './components/TodoModal';
import { Loader } from './components/Loader';

import { getTodos } from './api';

export const App: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [filter, setFilter] = useState<string>('all');
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);

  const filterHandler = (value: string) => {
    setFilter(value);
  };

  const searchHandler = (value: string) => {
    setQuery(value.toLowerCase());
  };

  const selectTodoHandler = (todo: Todo) => {
    setSelectedTodo(todo);
  };

  useEffect(() => {
    setLoading(true);
    getTodos()
      .then(fetchedTodos => {
        setTodos(fetchedTodos);
      })
      .catch(() => {
        setError('Loading error, try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const showedTodos = () => {
    let filteredTodos = [...todos];

    filteredTodos = filteredTodos.filter(todo =>
      todo.title.toLowerCase().includes(query),
    );

    if (filter) {
      if (filter === 'active') {
        return filteredTodos.filter(todo => !todo.completed);
      }

      if (filter === 'completed') {
        return filteredTodos.filter(todo => todo.completed);
      }
    }

    return filteredTodos;
  };

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                onSelect={filterHandler}
                onSearch={searchHandler}
                query={query}
              />
            </div>

            <div className="block">
              {loading && <Loader />}
              {!loading && error && <p>{error}</p>}
              {!loading && todos.length === 0 && <p>No Todos</p>}
              {!loading && todos.length && (
                <TodoList
                  todos={showedTodos()}
                  onSelect={selectTodoHandler}
                  selected={selectedTodo?.id}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {selectedTodo && (
        <TodoModal onClose={() => setSelectedTodo(null)} todo={selectedTodo} />
      )}
    </>
  );
};
