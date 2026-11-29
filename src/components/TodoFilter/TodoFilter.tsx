import React from 'react';

type Props = {
  onChangeTextInSearch: (value: string) => void;
  onClearSearch: () => void;
  onSelectFilter: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  currDebounceText: string;
};

export const TodoFilter: React.FC<Props> = ({
  onChangeTextInSearch,
  currDebounceText,
  onClearSearch,
  onSelectFilter,
}) => (
  <form className="field has-addons">
    <p className="control">
      <span className="select">
        <select data-cy="statusSelect" onChange={onSelectFilter}>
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
        value={currDebounceText}
        onChange={e => onChangeTextInSearch(e.target.value)}
      />
      <span className="icon is-left">
        <i className="fas fa-magnifying-glass" />
      </span>

      {currDebounceText && (
        <span className="icon is-right" style={{ pointerEvents: 'all' }}>
          {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
          <button
            data-cy="clearSearchButton"
            type="button"
            className="delete"
            onClick={onClearSearch}
          />
        </span>
      )}
    </p>
  </form>
);
