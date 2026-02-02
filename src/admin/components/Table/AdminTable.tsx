import { useMemo, useState } from 'react';
import './AdminTable.scss';

import FilterArrow from '../../../assets/admin/icons/filterBlackArrow.svg';
import EyeIcon from '../../../assets/admin/icons/eyeTableData.svg';
import ViewIcon from '../../../assets/admin/icons/viewTableData.svg';

export interface Column<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

interface AdminTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onView?: (id: string | number) => void;
  onSort?: (key: keyof T) => void;
}

const AdminTable = <T extends { id: string | number }>({
  columns,
  data,
  onView,
  onSort,
}: AdminTableProps<T>) => {
  

  const [openFilter, setOpenFilter] = useState<keyof T | null>(null);
  const [filters, setFilters] = useState<
    Partial<Record<keyof T, Set<unknown>>>
  >({});

  const toggleFilterValue = (key: keyof T, value: unknown) => {
    setFilters(prev => {
      const current = prev[key] ?? new Set();
      const next = new Set(current);

      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }

      return { ...prev, [key]: next };
    });
  };

  const filteredData = useMemo(() => {
    return data.filter(row =>
      Object.entries(filters).every(([key, values]) => {
        if (!values || values.size === 0) return true;
        return values.has(row[key as keyof T]);
      })
    );
  }, [data, filters]);

  const columnValues = useMemo(() => {
    const map: Partial<Record<keyof T, Set<unknown>>> = {};
    columns.forEach(col => {
      if (!col.sortable) return;
      map[col.key] = new Set(data.map(row => row[col.key]));
    });
    return map;
  }, [columns, data]);

  return (
    <div className="admin-table">
      <div className="admin-table__header">
        <div className="admin-table__cell admin-table__cell--checkbox">
          <input type="checkbox" />
        </div>

        {columns.map(col => (
          <div key={col.key as string} className="admin-table__cell">
            <span>{col.label}</span>

            {col.sortable && (
              <div
                className="admin-table__filter"
                onClick={e => {
                  e.stopPropagation();
                  setOpenFilter(prev => (prev === col.key ? null : col.key));
                  onSort?.(col.key);
                }}
              >
                <img src={FilterArrow} alt="" />

                {openFilter === col.key && (
                  <div className="admin-table__filter-dropdown">
                    {[...(columnValues[col.key] ?? [])].map(value => (
                      <label key={String(value)}>
                        <input
                          type="checkbox"
                          checked={filters[col.key]?.has(value) ?? false}
                          onChange={() => toggleFilterValue(col.key, value)}
                        />
                        <span>{String(value)}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        <div className="admin-table__cell admin-table__cell--actions" />
      </div>

      {filteredData.map(row => (
        <div className="admin-table__row" key={row.id}>
          <div className="admin-table__cell admin-table__cell--checkbox">
            <input type="checkbox" />
          </div>

          {columns.map(col => {
            const cellValue = row[col.key];

            return (
              <div key={col.key as string} className="admin-table__cell">
                {col.key === 'history' ? (
                  <span className="admin-table__view">
                    {col.render ? col.render(cellValue, row) : 'View'}
                    <img src={ViewIcon} alt="" />
                  </span>
                ) : col.render ? (
                  col.render(cellValue, row)
                ) : typeof cellValue === 'string' ||
                  typeof cellValue === 'number' ||
                  typeof cellValue === 'boolean' ? (
                  cellValue
                ) : (
                  ''
                )}
              </div>
            );
          })}

          <div
            className="admin-table__cell admin-table__cell--actions"
            onClick={() => onView?.(row.id)}
          >
            <img src={EyeIcon} alt="view details" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminTable;