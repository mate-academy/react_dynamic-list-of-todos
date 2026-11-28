import { Loader } from '../Loader';
import { Todo } from '../../types/Todo';
import { User } from '../../types/User';

type Props = {
  todos: Todo[] | undefined;
  user: User | null;
  idOfClickedTodo: number;
  isLoading: true | false;
  handleDeleteTodoModal: () => void;
};

export const TodoModal: React.FC<Props> = ({
  todos,
  user,
  idOfClickedTodo,
  isLoading,
  handleDeleteTodoModal,
}) => {
  const clickedTodo = todos.find(todo => todo.id === idOfClickedTodo);

  return (
    <div className="modal is-active" data-cy="modal">
      <div className="modal-background" />

      {isLoading ? (
        <Loader />
      ) : (
        <div className="modal-card">
          <header className="modal-card-head">
            <div
              className="modal-card-title has-text-weight-medium"
              data-cy="modal-header"
            >
              Todo #{clickedTodo?.id}
            </div>

            {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
            <button
              type="button"
              className="delete"
              data-cy="modal-close"
              onClick={handleDeleteTodoModal}
            />
          </header>

          <div className="modal-card-body">
            <p className="block" data-cy="modal-title">
              {clickedTodo?.title}
            </p>

            <p className="block" data-cy="modal-user">
              {clickedTodo?.completed ? (
                <strong className="has-text-success">Done</strong>
              ) : (
                <strong className="has-text-danger">Planned</strong>
              )}

              {' by '}

              <a href="mailto:Sincere@april.biz">{user?.name}</a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
