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
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const delayTimer = setTimeout(() => {
      setIsLoading(true);
    }, 200);

    getTodos()
      .then(text => {
        setTodos([...text]);
      })
      .catch(() => {
        throw new Error('There is not todos at all');
      });

    if (userIdOfClickedTodo >= 0) {
      getUser(userIdOfClickedTodo)
        .then(currUser => {
          setUser(currUser);
        })
        .catch(() => {
          throw new Error('There is not users at all');
        })
        .finally(() => {
          clearTimeout(delayTimer);
          setTimeout(() => setIsLoading(false), 500);
        });
    }
  }, [userIdOfClickedTodo]);

  const handleButtonEye = (id: number, userId: number) => {
    setClickedButtonEye(true);
    setIdOfClickedTodo(id);
    setUserIdOfClickedTodo(userId);
  };

  const handleDeleteTodoModal = () => {
    setClickedButtonEye(false);
    setIsLoading(true);
  };

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter />
            </div>

            <div className="block">
              <Loader />
              <TodoList
                todos={todos}
                handleButtonEye={handleButtonEye}
                idOfClickedTodo={idOfClickedTodo}
              />
            </div>
          </div>
        </div>
      </div>

      {clickedButtonEye && (
        <TodoModal
          todos={todos}
          user={user}
          idOfClickedTodo={idOfClickedTodo}
          isLoading={isLoading}
          handleDeleteTodoModal={handleDeleteTodoModal}
        />
      )}
    </>
  );
};
