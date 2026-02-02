import { useState, useEffect } from 'react';
import AdminPageHeader from '../../components/PageHeader/AdminPageHeader';
import AdminTable from '../../components/Table/AdminTable';
import AdminPagination from '../../components/Pagination/AdminPagination';
import type { Column } from '../../components/Table/AdminTable';
import { getOrders } from '../../services/admin.api';

interface Order {
  id: number;
  client: string;
  establishment: string;
  rider: string | null;
  orderNumber: string;
  amount: number;
  orderStatus: string;
  pickupTime: string;
  deliveryTime: string;
  items: number;
}

const columns: Column<Order>[] = [
  {
    key: 'client',
    label: 'Client',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'establishment',
    label: 'Establishment',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'rider',
    label: 'Rider',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'orderNumber',
    label: 'Order Number',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'amount',
    label: 'Amount',
    sortable: true,
    render: value => (value != null ? value : '-'),
  },
  {
    key: 'orderStatus',
    label: 'Order',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'pickupTime',
    label: 'Pickup',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'deliveryTime',
    label: 'Delivery',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'items',
    label: 'Items',
    sortable: true,
    render: value => (value != null ? value : '-'),
  },
];

const PAGE_SIZE = 10;

const AdminOrdersPage = () => {
  const [data, setData] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await getOrders({ page: page - 1, size: PAGE_SIZE });

        const orders: Order[] = (response.data.content as unknown[]).map(
          item => {
            const o = item as Record<string, unknown>;
            return {
              id: o.id as number,
              client: (o.userName as string) ?? '-',
              establishment: (o.restaurantName as string) ?? '-',
              rider: (o.rider as string) ?? null,
              orderNumber: (o.number as string) ?? '-',
              amount: (o.totalSum as number) ?? 0,
              orderStatus: (o.status as string) ?? '-',
              pickupTime: (o.date as string) ?? '-',
              deliveryTime: (o.deliveryTime as string) ?? '-',
              items: (o.items as number) ?? 0,
            };
          }
        );

        setData(orders);
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error('Error fetching orders:', error);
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
        title="Order History"
        breadcrumbs={['Home', 'Users', 'Order History']}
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
          onView={id => console.log('view order', id)}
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

export default AdminOrdersPage;
