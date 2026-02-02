import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import AdminPageHeader from '../../components/PageHeader/AdminPageHeader';
import AdminTable from '../../components/Table/AdminTable';
import AdminPagination from '../../components/Pagination/AdminPagination';
import type { Column } from '../../components/Table/AdminTable';
import { getClients } from '../../services/admin.api';
import AdminViewModal, {
  type FieldConfig,
} from '../../components/Modals/AdminViewModal';

interface Client {
  id: number;
  fullName: string;
  username: string;
  city: string | null;
  address: string | null;
  avatarUrl?: string | null;
  orders?: number;
  history?: unknown;
}

// Table columns
const columns: Column<Client>[] = [
  {
    key: 'fullName',
    label: 'Name',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'username',
    label: 'Number',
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
    key: 'address',
    label: 'Address',
    sortable: true,
    render: value => (value ? String(value) : '-'),
  },
  {
    key: 'orders',
    label: 'Orders',
    sortable: true,
    render: (_value, row) => (row.orders != null ? row.orders : '-'),
  },
  {
    key: 'history',
    label: 'Order History',
    sortable: true,
    render: (_value, row) => (
      <span
        className="admin-table__cell--view"
        onClick={() => console.log('view client', row.id)}
      >
        view
      </span>
    ),
  },
];

const PAGE_SIZE = 10;

const AdminClientsPage = () => {
  const navigate = useNavigate();

  const [data, setData] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const response = await getClients({
          page: page - 1,
          size: PAGE_SIZE,
        });

        const clients: Client[] = (response.data.content as unknown[]).map(
          item => {
            const c = item as Record<string, unknown>;
            return {
              id: c.id as number,
              fullName: c.fullName as string,
              username: c.username as string,
              city: c.city as string | null,
              address: c.address as string | null,
              orders: c.orders as number | undefined,
              history: c.history,
            };
          }
        );

        setData(clients);
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error('Error fetching clients:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page]);

  if (loading) return <div>Loading...</div>;

  const modalFields: FieldConfig<Client>[] = [
    { label: 'Full Name:', key: 'fullName' },
    { label: 'Phone:', key: 'username' },
    { label: 'City:', key: 'city' },
    { label: 'Address:', key: 'address' },
    { label: 'Orders:', key: 'orders' },
  ];

  return (
    <>
      <AdminPageHeader
        title="Clients"
        breadcrumbs={['Home', 'Users', 'Clients']}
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
          onView={id => {
            const client = data.find(c => c.id === id) ?? null;
            setSelectedClient(client);
            setModalOpen(true);
          }}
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

      <AdminViewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        data={selectedClient}
        fields={modalFields}
        avatarKey="avatarUrl"
        onEdit={(id: number) => navigate(`/admin/clients/edit/${id}`)}
      />
    </>
  );
};

export default AdminClientsPage;
