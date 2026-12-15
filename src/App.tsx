/* eslint-disable no-console */
/* eslint-disable max-len */
import React, { useEffect, useState } from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import { TodoModal } from './components/TodoModal';
import { Loader } from './components/Loader';
import { Todo } from './types/Todo';
import { getTodos } from './api';

enum Status {
  Completed = 'completed',
  Active = 'active',
}

type FilterType = 'all' | 'completed' | 'active';

export const App: React.FC = () => {
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [isLoadingUser, setIsLoadingUser] = useState(false);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [typeFilter, setTypeFilter] = useState<FilterType>('all');
  const [query, setQuery] = useState('');
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);

  const visibleTodos = todos.filter(todo => {
    const todoNormalized = todo.title.trim().toLowerCase();

    if (!todoNormalized.includes(query.trim().toLowerCase())) {
      return false;
    }

    if (typeFilter === Status.Active) {
      return !todo.completed;
    } else if (typeFilter === Status.Completed) {
      return todo.completed;
    }

    return true;
  });

  useEffect(() => {
    setIsLoadingList(true);
    getTodos()
      .then(data => setTodos(data))
      .catch(error => console.log(error))
      .finally(() => setIsLoadingList(false));
  }, []);

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                typeFilter={typeFilter}
                onTypeFilter={setTypeFilter}
                query={query}
                onQuery={setQuery}
              />
            </div>

            <div className="block">
              {isLoadingList && <Loader />}
              <TodoList
                todos={visibleTodos}
                onSelectedTodo={setSelectedTodo}
                selectedTodo={selectedTodo}
              />
            </div>
          </div>
        </div>
      </div>

      {selectedTodo && (
        <TodoModal
          onSelectedTodo={setSelectedTodo}
          isLoadingUser={isLoadingUser}
          onIsLoadingUser={setIsLoadingUser}
          selectedTodo={selectedTodo}
        />
      )}
    </>
  );
};
