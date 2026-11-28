/* eslint-disable max-len */
import React, { useEffect, useState } from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import { TodoModal } from './components/TodoModal';
import { Loader } from './components/Loader';
import { getTodos, getUser } from './api';
import { Todo } from './types/Todo';
import { User } from './types/User';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const [idOfClickedTodo, setIdOfClickedTodo] = useState(-1);
  const [userIdOfClickedTodo, setUserIdOfClickedTodo] = useState(-1);
  const [clickedButtonEye, setClickedButtonEye] = useState(false);

  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [isLoadingTodo, setIsLoadingTodo] = useState(true);

  const [currDebounceText, setcurrDebounceText] = useState('');
  const [textSearchFilter, setTextSearchFilter] = useState('');
  const [statusForFilter, setStatusForFilter] = useState('all');

  useEffect(() => {
    setIsLoadingTodo(true);
    getTodos()
      .then(text => {
        setTodos([...text]);
      })
      .catch(() => {
        throw new Error('There is not todos at all');
      })
      .finally(() => {
        setIsLoadingTodo(false);
      });
  }, []);

  useEffect(() => {
    setIsLoadingUser(true);
    if (userIdOfClickedTodo >= 0) {
      getUser(userIdOfClickedTodo)
        .then(currUser => {
          setUser(currUser);
        })
        .catch(() => {
          throw new Error('There is not users at all');
        })
        .finally(() => {
          setIsLoadingUser(false);
        });
    }
  }, [userIdOfClickedTodo]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setTextSearchFilter(currDebounceText);
    }, 500);

    return () => {
      clearTimeout(debounceTimer);
    };
  }, [currDebounceText, todos, textSearchFilter]);

  const handleButtonEye = (id: number, userId: number) => {
    setClickedButtonEye(true);
    setIdOfClickedTodo(id);
    setUserIdOfClickedTodo(userId);
  };

  const handleDeleteTodoModal = () => {
    setClickedButtonEye(false);
    setIsLoadingUser(true);
    setUserIdOfClickedTodo(-1);
  };

  const handleChangeTextInSearch = (value: string) => {
    setcurrDebounceText(value);
  };

  const handleClearSearch = () => {
    setcurrDebounceText('');
    setTextSearchFilter('');
  };

  const handleSelectFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatusForFilter(e.target.value);
  };

  const filteredTodos = React.useMemo(() => {
    const filteredByText = [...todos].filter(todo =>
      todo.title.toLowerCase().includes(textSearchFilter.toLowerCase()),
    );

    switch (statusForFilter) {
      case 'all':
        return filteredByText;
      case 'active':
        return filteredByText.filter(todo => !todo.completed);
      case 'completed':
        return filteredByText.filter(todo => todo.completed);
      default:
    }
  }, [todos, statusForFilter, textSearchFilter]);

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>
            <div className="block">
              <TodoFilter
                handleChangeTextInSearch={handleChangeTextInSearch}
                currDebounceText={currDebounceText}
                handleClearSearch={handleClearSearch}
                handleSelectFilter={handleSelectFilter}
              />
            </div>

            <div className="block">
              {isLoadingTodo ? (
                <Loader />
              ) : (
                <TodoList
                  todos={filteredTodos}
                  handleButtonEye={handleButtonEye}
                  idOfClickedTodo={idOfClickedTodo}
                  clickedButtonEye={clickedButtonEye}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {clickedButtonEye && (
        <TodoModal
          todos={todos}
          user={user}
          idOfClickedTodo={idOfClickedTodo}
          isLoading={isLoadingUser}
          handleDeleteTodoModal={handleDeleteTodoModal}
        />
      )}
    </>
  );
};
