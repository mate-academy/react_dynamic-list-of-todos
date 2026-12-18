/* eslint-disable max-len */
import React, {useState, useEffect} from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import {getTodos} from './api'
import { Todo } from "./types/Todo";
// @ts-ignore JSX compiler option is missing in the project configuration.
import { TodoList } from './components/TodoList';
// @ts-ignore JSX compiler option is missing in the project configuration.
import { TodoFilter } from './components/TodoFilter';
// @ts-ignore JSX compiler option is missing in the project configuration.
import { TodoModal } from './components/TodoModal';
// @ts-ignore JSX compiler option is missing in the project configuration.
import { Loader } from './components/Loader';

export const App: React.FC = () => {
 const [todos, setTodos] = useState<Todo[]>([]);
 const [isLoading, setIsLoading] = useState(false)
 const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null)
 const [query, setQuery] = useState('');
 const [status, setStatus] = useState('all');



 useEffect(() => {
  setIsLoading(true);

  getTodos().then(setTodos).finally(() => setIsLoading(false));
 },[])

 const visibleTodos = todos.filter(todo => {const matchStatus =
  status === 'all' ||(status === 'completed' && todo.completed) ||
  (status === 'active' && !todo.completed)


   const normalizedQuery = query.toLowerCase().trim();
   const matchQuery = todo.title.toLowerCase().includes(normalizedQuery)

   return  matchStatus && matchQuery
   });
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'div',
      {className: 'section'},
      React.createElement(
        'div',
        {className: 'container'},
        React.createElement(
          'div',
          {className: 'box'},
          React.createElement('h1', {className: 'title'}, 'Todos:'),
          React.createElement(
            'div',
            {className: 'block'},
            React.createElement(TodoFilter, {
              query,
              status,
              onQueryChange: setQuery,
              onStatusChange: setStatus,
            }),
          ),
          React.createElement(
            'div',
            {className: 'block'},
            isLoading
              ? React.createElement(Loader)
              : React.createElement(TodoList, {
                todos: visibleTodos,
                onSelectTodo: setSelectedTodo,
                selectedTodo,
              }),
          ),
        ),
      ),
    ),
    selectedTodo && React.createElement(TodoModal, {
      todo: selectedTodo,
      onClose: () => setSelectedTodo(null),
    }),
  );
};
