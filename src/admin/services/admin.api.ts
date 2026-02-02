import http from '../../services/api/http';

interface LoginResponse {
  token: string;
  refreshToken: string;
}

export const loginAdmin = async () => {
  const response = await http.post<LoginResponse>('/api/auth/login', {
    username: 'admin',
    password: 'admin123',
  });

  localStorage.setItem('accessToken', response.data.token);
  return response.data;
};

export const getClients = (params: { page: number; size: number }) => {
  return http.get('/api/admin/clients', { params });
};

export const createClient = (data: {
  fullName: string;
  username: string;
  email: string;
  role: 'CLIENT';
  avatarUrl: string;
  city: string;
  address: string;
}) => {
  return http.post('/api/admin/clients', data);
};

export const updateClient = (
  id: number,
  data: {
    fullName: string;
    email: string;
    avatarUrl: string;
    city: string;
    address: string;
  }
) => {
  return http.put(`/api/admin/clients/${id}`, data);
};

export const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  //   return http.post('/api/files/upload', formData, {
  //     headers: {
  //       'Content-Type': 'multipart/form-data',
  //     },
  //   });
  // };

  return http.post<Record<string, string>>('/api/files/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const getRestaurants = (params: { page: number; size: number }) => {
  return http.get('/api/admin/restaurants', { params });
};

export const getOrders = (params: { page: number; size: number }) => {
  return http.get('/api/admin/orders', { params });
};
