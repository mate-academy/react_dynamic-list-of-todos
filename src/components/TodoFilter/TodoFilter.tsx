type Props = {
  setFilter: (filter: 'all' | 'active' | 'completed') => void;
  search: string;
  setSearch: (value: string) => void;
};

export const TodoFilter: React.FC<Props> = ({
  setFilter,
  search,
  setSearch,
}) => (
  <form className="field has-addons">
    <p className="control">
      <span className="select">
        <select
          data-cy="statusSelect"
          onChange={event => {
            setFilter(event.target.value as 'all' | 'active' | 'completed');
          }}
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
        value={search}
        onChange={event => {
          setSearch(event.target.value);
        }}
      />
      <span className="icon is-left">
        <i className="fas fa-magnifying-glass" />
      </span>

      <span className="icon is-right" style={{ pointerEvents: 'all' }}>
        {search && (
          <button
            data-cy="clearSearchButton"
            type="button"
            className="delete"
            onClick={() => {
              setSearch('');
            }}
          />
        )}
      </span>
    </p>
  </form>
);
