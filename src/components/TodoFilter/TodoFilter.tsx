import { Status } from '../../types/Status';

type Props = {
  status: Status;
  value: string;
  onStatusChange: (selectedStatus: Status) => void;
  onQueryChange: (filter: string) => void;
  onClear: () => void;
};

export const TodoFilter: React.FC<Props> = ({
  status,
  value,
  onStatusChange,
  onQueryChange,
  onClear,
}) => (
  <form className="field has-addons">
    <p className="control">
      <span className="select">
        <select
          data-cy="statusSelect"
          value={status}
          onChange={event => onStatusChange(event.target.value as Status)}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </span>
    </p>

    <p className="control is-expanded has-icons-left has-icons-right">
      <input
        data-cy="searchInput"
        type="text"
        className="input"
        placeholder="Search..."
        value={value}
        onChange={event => onQueryChange(event.target.value)}
      />
      <span className="icon is-left">
        <i className="fas fa-magnifying-glass" />
      </span>

      <span className="icon is-right" style={{ pointerEvents: 'all' }}>
        {value && (
          <button
            data-cy="clearSearchButton"
            type="button"
            className="delete"
            onClick={onClear}
          />
        )}
      </span>
    </p>
  </form>
);
