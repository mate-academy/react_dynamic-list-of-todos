import { ChangeEvent, useState } from 'react';
import { FilterBy } from '../../types/FilterBy';

type Props = {
  onFilterByChange: (filter: FilterBy) => void;
  onFilterTextChange: (filter: string) => void;
};

const isFilterBy = (value: string): value is FilterBy =>
  value === 'all' || value === 'active' || value === 'completed';

export const TodoFilter: React.FC<Props> = ({
  onFilterByChange,
  onFilterTextChange,
}) => {
  const [query, setQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterBy>('all');

  const handleFilterChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.currentTarget.value;

    if (isFilterBy(value)) {
      setSelectedFilter(value);
      onFilterByChange(value);
    }
  };

  const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value;

    setQuery(value);
    onFilterTextChange(value);
  };

  const handleQueryClear = () => {
    setQuery('');
    onFilterTextChange('');
  };

  return (
    <form className="field has-addons">
      <p className="control">
        <span className="select">
          <select
            value={selectedFilter}
            onChange={handleFilterChange}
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
          onChange={handleQueryChange}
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
              onClick={handleQueryClear}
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
