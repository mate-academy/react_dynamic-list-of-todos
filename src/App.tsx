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
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [searchValue, setSearchValue] = useState('');
  const [statusValue, setStatusValue] = useState('all');

  const handleSelectTodo = (todo: Todo | null) => {
    setSelectedTodo(todo);
  };

  const handleCloseTodo = () => {
    setSelectedTodo(null);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedValue = event.target.value;

    setSearchValue(selectedValue);
  };

  const handleStatusChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = event.target.value;

    setStatusValue(selectedValue);
  };

  const handleClearSearch = () => {
    setSearchValue('');
  };

  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.title
      .toLowerCase()
      .includes(searchValue.toLowerCase());
    const matchesStatus =
      statusValue === 'all' ||
      (statusValue === 'active' && !todo.completed) ||
      (statusValue === 'completed' && todo.completed);

    return matchesSearch && matchesStatus;
  });

  useEffect(() => {
    setIsLoading(true);

    getTodos()
      .then(setTodos)
      .catch(err => {
        return err;
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                onSearch={handleSearch}
                onStatusChange={handleStatusChange}
                searchValue={searchValue}
                handleClear={handleClearSearch}
              />
            </div>

            <div className="block">
              {isLoading && <Loader />}
              <TodoList
                todos={filteredTodos}
                onSelectTodo={handleSelectTodo}
                selectedTodo={selectedTodo}
              />
            </div>
          </div>
        </div>
      </div>

      {selectedTodo && (
        <TodoModal selectedTodo={selectedTodo} handleClose={handleCloseTodo} />
      )}
    </>
  );
};
