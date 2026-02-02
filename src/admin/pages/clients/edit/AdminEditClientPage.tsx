import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  updateClient,
  uploadFile,
  getClients,
} from '../../../services/admin.api';

import AdminPageHeader from '../../../components/PageHeader/AdminPageHeader';
import UploadIcon from '../../../../assets/admin/icons/upload.svg';
import '../add/AdminAddClientPage.scss';

interface ClientApi {
  id: number;
  fullName: string;
  username: string;
  city?: string | null;
  address?: string | null;
  avatarUrl?: string | null;
}

const PHONE_MIN_LENGTH = 10;
const PHONE_MAX_LENGTH = 15;
const PHONE_ALLOWED_REGEX = /^[\d+\-\s]*$/;

const AdminEditClientPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
    avatar: null as File | null,
    avatarPreview: '',
  });

  const [errors, setErrors] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
  });

  useEffect(() => {
    const loadClient = async () => {
      const response = await getClients({ page: 0, size: 100 });
      const client = response.data.content.find(
        (c: ClientApi) => String(c.id) === id
      );
      if (!client) return;

      setForm({
        fullName: client.fullName,
        phone: client.username,
        city: client.city ?? '',
        address: client.address ?? '',
        avatar: null,
        avatarPreview: client.avatarUrl ?? '',
      });
    };

    loadClient();
  }, [id]);

  const validateField = (name: keyof typeof errors, value: string) => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Name is required';
        if (!/^[a-zA-Zа-яА-Я\s'-]+$/.test(value))
          return 'Name must contain only letters';
        return '';
      case 'phone': {
        if (!value.trim()) return 'Phone is required';

        if (!PHONE_ALLOWED_REGEX.test(value))
          return 'Only digits, spaces, + and - are allowed';

        const digitsCount = value.replace(/\D/g, '').length;

        if (digitsCount < PHONE_MIN_LENGTH)
          return `Phone must be at least ${PHONE_MIN_LENGTH} digits`;

        if (digitsCount > PHONE_MAX_LENGTH)
          return `Phone must be no more than ${PHONE_MAX_LENGTH} digits`;

        return '';
      }

      case 'city':
        if (!value.trim()) return 'City is required';
        if (!/^[a-zA-Zа-яА-Я\s'-]+$/.test(value))
          return 'City must contain only letters';
        return '';

      case 'address':
        if (!value.trim()) return 'Address is required';
        if (!/^[a-zA-Zа-яА-Я0-9\s.,'-]+$/.test(value))
          return 'Address contains invalid characters';
        if (value.trim().length < 3) return 'Address is too short';
        return '';

      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const field = name as keyof typeof errors;

    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setForm(prev => ({
      ...prev,
      avatar: file,
      avatarPreview: URL.createObjectURL(file),
    }));
  };

  const isValid =
    !errors.fullName &&
    !errors.phone &&
    !errors.city &&
    !errors.address &&
    !!form.fullName.trim() &&
    !!form.phone.trim() &&
    !!form.city.trim() &&
    !!form.address.trim();

  const handleSave = async () => {
    if (!isValid) return;

    let avatarUrl = form.avatarPreview;

    if (form.avatar) {
      const uploadResponse = await uploadFile(form.avatar);
      avatarUrl = Object.values(uploadResponse.data)[0] as string;
    }

    await updateClient(Number(id), {
      fullName: form.fullName.trim(),
      email: '',
      avatarUrl,
      city: form.city.trim(),
      address: form.address.trim(),
    });

    navigate('/admin/clients');
  };

  return (
    <>
      <AdminPageHeader
        title="Edit client"
        breadcrumbs={['Home', 'Users', 'Clients', 'Edit']}
        hideFilters
      />

      <div className="add-client">
        <div className="add-client__form">
          <div className="add-client__avatar-wrapper">
            <label className="add-client__avatar-box">
              {form.avatarPreview ? (
                <img src={form.avatarPreview} alt="avatar" />
              ) : (
                <img src={UploadIcon} alt="upload" />
              )}
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
            </label>
          </div>

          {(['fullName', 'phone', 'city', 'address'] as const).map(field => (
            <div className="add-client__field" key={field}>
              <label>
                {field === 'fullName'
                  ? 'Name'
                  : field === 'phone'
                    ? 'Phone number'
                    : field === 'city'
                      ? 'City'
                      : 'Delivery address'}
              </label>

              <input
                name={field}
                value={form[field]}
                onChange={handleChange}
                maxLength={field === 'phone' ? PHONE_MAX_LENGTH + 5 : undefined}
              />

              {errors[field] && <span className="error">{errors[field]}</span>}
            </div>
          ))}
        </div>

        <div className="add-client__actions">
          <button className="cancel" onClick={() => navigate('/admin/clients')}>
            Cancel
          </button>
          <button className="add" disabled={!isValid} onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </>
  );
};

export default AdminEditClientPage;
