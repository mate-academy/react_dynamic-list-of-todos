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

export type Status = (event: React.ChangeEvent<HTMLSelectElement>) => void;
export type Query = (event: React.ChangeEvent<HTMLInputElement>) => void;

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [status, setStatus] = useState('all');
  const [query, setQuery] = useState('');
  const [todoLoading, setTodoLoading] = useState(true);
  const [userLoading, setUserLoading] = useState(true);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [showTodoModal, setShowTodoModal] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const handleQueryClear = (): void => {
    setQuery('');
  };

  const handleQueryChange: Query = event => {
    setQuery(event.target.value);
  };

  const handleStatusChange: Status = event => {
    setStatus(event.target.value);
  };

  const filterTodos = (todoss: Todo[]) => {
    let newTodos = [...todoss];

    if (status === 'active') {
      newTodos = newTodos.filter(todo => !todo.completed);
    }

    if (status === 'completed') {
      newTodos = newTodos.filter(todo => todo.completed);
    }

    return newTodos.filter(todo =>
      todo.title.toLowerCase().includes(query.toLowerCase()),
    );
  };

  useEffect(() => {
    if (!selectedTodo) {
      return;
    }

    getUser(selectedTodo.userId)
      .then(setUser)
      .catch(() => {
        alert('Failed to load user. Please try again.');
      })
      .finally(() => setUserLoading(false));
  }, [selectedTodo]);

  useEffect(() => {
    getTodos()
      .then(setTodos)
      .catch(() => {
        alert('Failed to load goods. Please try again.');
      })
      .finally(() => setTodoLoading(false));
  }, []);

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                onStatusChange={handleStatusChange}
                onQueryChange={handleQueryChange}
                query={query}
                onQueryClear={handleQueryClear}
              />
            </div>

            <div className="block">
              {todoLoading ? (
                <Loader />
              ) : (
                <TodoList
                  todos={filterTodos(todos)}
                  setSelectedTodo={setSelectedTodo}
                  setShowTodoModal={setShowTodoModal}
                  setUserLoading={setUserLoading}
                  selectedTodo={selectedTodo}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {showTodoModal && (
        <TodoModal
          user={user}
          userLoading={userLoading}
          todo={selectedTodo}
          setShowTodoModal={setShowTodoModal}
          setSelectedTodo={setSelectedTodo}
        />
      )}
    </>
  );
};
