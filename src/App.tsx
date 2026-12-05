/* eslint-disable prettier/prettier */
/* eslint-disable max-len */
import React, { useEffect, useMemo, useState } from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import { TodoModal } from './components/TodoModal';
import { Loader } from './components/Loader';
import { getTodos } from './api';
import { Todo } from './types/Todo';
import { Status } from './types/Status';

export const App: React.FC = () => {
  const [status, setStatus] = useState<Status>('all');
  const [posts, setPosts] = useState<Todo[]>([]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedPost, setSelectedPost] = useState<Todo | null>(null);

  const handleFilterSelect = (selectedStatus: Status) => {
    setStatus(selectedStatus);
  };

  const handleSearchPostByName = (filter: string) => {
    setQuery(filter);
  };

  const handleClearFilter = () => {
    setQuery('');
  };

  useEffect(() => {
    setErrorMessage('');
    getTodos()
      .then(setPosts)
      .catch(error => setErrorMessage(error.message))
      .finally(() => setIsLoading(false));
  }, []);

  const visiblePosts = useMemo(
    () =>
      posts.filter((post: Todo): boolean => {
        if (status === 'active') {
          return !post.completed;
        }

        if (status === 'completed') {
          return post.completed;
        }

        return true;
      }),
    [posts, status],
  );

  const filteredVisiblePosts = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();

    return visiblePosts.filter((post: Todo): boolean =>
      post.title.toLowerCase().includes(normalizedQuery),
    );
  }, [visiblePosts, query]);

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter
                status={status}
                value={query}
                onStatusChange={handleFilterSelect}
                onQueryChange={handleSearchPostByName}
                onClear={handleClearFilter}
              />
            </div>

            <div className="block">
              {isLoading && <Loader />}

              {!isLoading && errorMessage && (
                <p data-cy="todosLoadingError" className="has-text-danger">
                  {errorMessage}
                </p>
              )}

              {!isLoading && !errorMessage && (
                <TodoList
                  posts={filteredVisiblePosts}
                  selectedPost={selectedPost}
                  onSelectPost = {setSelectedPost}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {selectedPost && (
        <TodoModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}


    </>
  );
};
