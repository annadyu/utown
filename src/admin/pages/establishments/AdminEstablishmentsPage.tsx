import { useEffect, useState } from 'react';
import AdminPageHeader from '../../components/PageHeader/AdminPageHeader';
import AdminTable from '../../components/Table/AdminTable';
import AdminPagination from '../../components/Pagination/AdminPagination';
import type { Column } from '../../components/Table/AdminTable';
import { getRestaurants } from '../../services/admin.api';

interface Establishment {
  id: number;
  title: string;
  phone: string | null;
  city: string | null;
  ordersCount: number;
  category: string | null;
  dishesCount: number;
  history?: unknown;
}

const columns: Column<Establishment>[] = [
  {
    key: 'title',
    label: 'Name',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'phone',
    label: 'Phone number',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'city',
    label: 'City',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'ordersCount',
    label: 'Number of orders',
    sortable: true,
    render: (_value, row) => (row.ordersCount != null ? row.ordersCount : '-'),
  },
  {
    key: 'category',
    label: 'Categories',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'dishesCount',
    label: 'Positions',
    sortable: true,
    render: (_value, row) => (row.dishesCount != null ? row.dishesCount : '-'),
  },
  {
    key: 'history',
    label: 'Order history',
    sortable: true,
    render: (_value, row) => (
      <span
        className="admin-table__cell--view"
        onClick={() => console.log('view establishment', row.id)}
      >
        view
      </span>
    ),
  },
];

const PAGE_SIZE = 10;

const AdminEstablishmentsPage = () => {
  const [data, setData] = useState<Establishment[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const response = await getRestaurants({
          page: page - 1,
          size: PAGE_SIZE,
        });

        const establishments: Establishment[] = (
          response.data.content as unknown[]
        ).map(item => {
          const r = item as Record<string, unknown>;

          return {
            id: r.id as number,
            title: r.title as string,
            phone: (r.phone as string) ?? null,
            city: (r.city as string) ?? null,
            ordersCount: r.ordersCount as number,
            category: (r.category as string) ?? null,
            dishesCount: r.dishesCount as number,
          };
        });

        setData(establishments);
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error('Error fetching establishments:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page]);

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <AdminPageHeader
        title="Establishments"
        breadcrumbs={['Home', 'Users', 'Establishments']}
      />

      <div
        style={{
          marginTop: '17px',
          display: 'flex',
          flexDirection: 'column',
          minHeight: 'calc(100vh - 200px)',
        }}
      >
        <AdminTable
          columns={columns}
          data={data}
          onView={id => console.log('view establishment', id)}
          onSort={key => console.log('sort by', key)}
        />

        <div
          style={{
            marginTop: 'auto',
            paddingBottom: '58px',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <AdminPagination
            page={page}
            totalPages={totalPages}
            onChange={setPage}
          />
        </div>
      </div>
    </>
  );
};

export default AdminEstablishmentsPage;
