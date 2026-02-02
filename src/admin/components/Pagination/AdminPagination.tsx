import './AdminPagination.scss';

interface AdminPaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const AdminPagination = ({
  page,
  totalPages,
  onChange,
}: AdminPaginationProps) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="admin-pagination">
      <button
        className="admin-pagination__nav"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        Prev
      </button>

      <div className="admin-pagination__pages">
        {pages.map(p => (
          <button
            key={p}
            className={`admin-pagination__page ${
              p === page ? 'is-active' : ''
            }`}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        className="admin-pagination__nav"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default AdminPagination;
