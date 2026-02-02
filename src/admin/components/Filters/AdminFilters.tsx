import { useEffect, useState } from 'react';
import './AdminFilters.scss';

import SearchIcon from '../../../assets/admin/icons/search.svg';
import ArrowIcon from '../../../assets/admin/icons/filterBlackArrow.svg';

interface AdminFiltersProps {
  variant: 'search' | 'controls';
  onSearch?: (value: string) => void;
}

const DEBOUNCE_DELAY = 400;

const AdminFilters = ({ variant, onSearch }: AdminFiltersProps) => {
  const [searchValue, setSearchValue] = useState('');
  const [debouncedValue, setDebouncedValue] = useState('');

  // debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(searchValue);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [searchValue]);

  // trigger search after debounce
  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedValue.trim());
    }
  }, [debouncedValue, onSearch]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch?.(searchValue.trim());
    }
  };

  if (variant === 'search') {
    return (
      <div className="admin-filters admin-filters--search">
        {searchValue === '' && <img src={SearchIcon} alt="" />}

        <input
          type="search"
          placeholder="Search"
          aria-label="Search"
          value={searchValue}
          onChange={e => setSearchValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
    );
  }

  return (
    <div className="admin-filters admin-filters--controls">
      <div className="admin-filters__select-wrapper">
        <select>
          <option value="">Filter</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </select>
        <img src={ArrowIcon} alt="" />
      </div>

      <div className="admin-filters__select-wrapper">
        <select>
          <option value="">Choose action</option>
          <option value="1">Action 1</option>
          <option value="2">Action 2</option>
          <option value="3">Action 3</option>
        </select>
        <img src={ArrowIcon} alt="" />
      </div>

      <button type="button" className="admin-filters__apply">
        Apply
      </button>
    </div>
  );
};

export default AdminFilters;
