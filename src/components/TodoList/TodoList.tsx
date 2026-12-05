import React from 'react';
import { Todo } from '../../types/Todo';
import classNames from 'classnames';

type Props = {
  posts: Todo[];
  selectedPost: Todo | null;
  onSelectPost: (post: Todo) => void;
};

export const TodoList: React.FC<Props> = ({
  posts,
  selectedPost,
  onSelectPost,
}) => {
  return (
    <table className="table is-narrow is-fullwidth">
      <thead>
        <tr>
          <th>#</th>
          <th>
            <span className="icon">
              <i className="fas fa-check" />
            </span>
          </th>
          <th>Title</th>
          <th> </th>
        </tr>
      </thead>

      <tbody>
        {posts.length > 0 &&
          posts.map(post => {
            const isSelected = post.id === selectedPost?.id;

            return (
              <tr
                data-cy="todo"
                className={classNames({
                  'has-background-info-light': isSelected,
                })}
                key={post.id}
              >
                <td className="is-vcentered">{post.id}</td>
                <td className="is-vcentered">
                  {post.completed && (
                    <span className="icon" data-cy="iconCompleted">
                      <i className="fas fa-check" />
                    </span>
                  )}
                </td>

                <td className="is-vcentered is-expanded">
                  <p
                    className={classNames({
                      'has-text-danger': !post.completed,
                      'has-text-success': post.completed,
                    })}
                  >
                    {post.title}
                  </p>
                </td>
                <td className="has-text-right is-vcentered">
                  <button
                    data-cy="selectButton"
                    className="button"
                    type="button"
                    onClick={() => onSelectPost(post)}
                  >
                    <span className="icon">
                      <i
                        className={classNames({
                          'far fa-eye-slash': isSelected,
                          'far fa-eye': !isSelected,
                        })}
                      />
                    </span>
                  </button>
                </td>
              </tr>
            );
          })}
      </tbody>
    </table>
  );
};
