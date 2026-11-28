import { useState } from 'react';

type Props = {
  handleSelected: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  handleFilter: (query: string) => void;
};

export const TodoFilter: React.FC<Props> = ({
  handleSelected,
  handleFilter,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <form className="field has-addons">
      <p className="control">
        <span className="select">
          <select data-cy="statusSelect" onChange={handleSelected}>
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
          value={searchQuery}
          onChange={e => {
            setSearchQuery(e.target.value);
            handleFilter(e.target.value);
          }}
        />
        <span className="icon is-left">
          <i className="fas fa-magnifying-glass" />
        </span>

        <span className="icon is-right" style={{ pointerEvents: 'all' }}>
          {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
          {searchQuery !== '' && (
            <button
              data-cy="clearSearchButton"
              type="button"
              className="delete"
              onClick={() => {
                setSearchQuery('');
                handleFilter('');
              }}
            />
          )}
        </span>
      </p>
    </form>
  );
};
