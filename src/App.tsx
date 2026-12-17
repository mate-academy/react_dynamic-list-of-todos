/* eslint-disable max-len */
import React, { useCallback, useEffect, useState, useMemo } from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import { TodoModal } from './components/TodoModal';
import { Loader } from './components/Loader';
import { getTodos } from './api';
import { Todo } from './types/Todo';
import { FilterBy } from './types/FilterBy';

export const App: React.FC = () => {
  const [loader, setLoader] = useState(true);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [selectedTodo, setSelectedTodo] = useState<Todo | ''>('');
  const [filterBy, setFilterBy] = useState<FilterBy>('all');
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    setLoader(true);

    getTodos()
      .then(setTodos)
      .finally(() => setLoader(false));
  }, []);

  const handleTodoSelect = useCallback((todo: Todo | '') => {
    setSelectedTodo(todo);
    //eslint-disable-next-line
    console.log(todo);
  }, []);

  const filteredTodos = useMemo(() => {
    let newTodos: Todo[] = [];

    if (filterBy === 'all') {
      newTodos = todos;
    } else if (filterBy === 'active') {
      newTodos = todos.filter(todo => !todo.completed);
    } else if (filterBy === 'completed') {
      newTodos = todos.filter(todo => todo.completed);
    }

    return newTodos.filter(todo =>
      todo.title.toLowerCase().includes(filterText.toLowerCase()),
    );
  }, [filterBy, todos, filterText]);

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                onFilterByChange={setFilterBy}
                onFilterTextChange={setFilterText}
              />
            </div>

            <div className="block">
              {loader && <Loader />}
              {!loader && (
                <TodoList
                  todos={filteredTodos}
                  onTodoSelect={handleTodoSelect}
                  selectedTodoId={selectedTodo ? selectedTodo.id : null}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {selectedTodo && (
        <TodoModal todo={selectedTodo} onTodoSelect={handleTodoSelect} />
      )}
    </>
  );
};
