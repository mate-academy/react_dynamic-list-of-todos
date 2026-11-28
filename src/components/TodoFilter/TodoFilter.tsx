import React from 'react';

type Props = {
  handleChangeTextInSearch: (value: string) => void;
  handleClearSearch: () => void;
  handleSelectFilter: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  currDebounceText: string;
};

export const TodoFilter: React.FC<Props> = ({
  handleChangeTextInSearch,
  currDebounceText,
  handleClearSearch,
  handleSelectFilter,
}) => (
  <form className="field has-addons">
    <p className="control">
      <span className="select">
        <select data-cy="statusSelect" onChange={handleSelectFilter}>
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
        onChange={e => handleChangeTextInSearch(e.target.value)}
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
            onClick={handleClearSearch}
          />
        </span>
      )}
    </p>
  </form>
);
