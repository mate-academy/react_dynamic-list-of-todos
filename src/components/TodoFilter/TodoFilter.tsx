import { useState } from 'react';
import { FilterBy } from '../../types/FilterBy';

type Props = {
  setFilterBy: (filter: FilterBy) => void;
  setFilterText: (filter: string) => void;
};

const isFilterBy = (value: string): value is FilterBy =>
  value === 'all' || value === 'active' || value === 'completed';

export const TodoFilter: React.FC<Props> = ({ setFilterBy, setFilterText }) => {
  const [query, setQuery] = useState('');
  const [selection, setSelection] = useState<FilterBy>('all');

  return (
    <form className="field has-addons">
      <p className="control">
        <span className="select">
          <select
            value={selection}
            onChange={event => {
              const value = event.currentTarget.value;

              if (isFilterBy(value)) {
                setSelection(value);
                setFilterBy(value);
              }
            }}
            data-cy="statusSelect"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </span>
      </p>

      <p className="control is-expanded has-icons-left has-icons-right">
        <input
          onChange={event => {
            setQuery(event.target.value);
            setFilterText(event.target.value);
          }}
          data-cy="searchInput"
          type="text"
          className="input"
          value={query}
          placeholder="Search..."
        />
        <span className="icon is-left">
          <i className="fas fa-magnifying-glass" />
        </span>

        <span className="icon is-right" style={{ pointerEvents: 'all' }}>
          {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
          {query && (
            <button
              onClick={() => {
                setQuery('');
                setFilterText('');
              }}
              data-cy="clearSearchButton"
              type="button"
              className="delete"
            />
          )}
        </span>
      </p>
    </form>
  );
};
